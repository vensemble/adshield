"""Checks the features of AdShield one after another, in a real Chromium.

All sites are invented: every address ending in .example, and a few known ad servers, lead to a small web server on
this computer. Only the filter lists are downloaded. With --offline they cannot be, as on a computer without a
connection: then the built-in lists have to do the work.

To run it locally:
    pip install playwright
    playwright install chromium
    python tests/features_test.py [--offline] [--shard=1/3] [blocking] [engine] [pages] [updates] [lists] [menu]

The parts do not depend on each other and can run at the same time. --shard divides the regional lists of the part "lists".
"""
import hashlib
import json
import sys
import tempfile
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OFFLINE = '--offline' in sys.argv
PARTS = [x for x in sys.argv[1:] if x[0] != '-'] or ['blocking', 'engine', 'pages', 'updates', 'lists', 'menu']
SHARD, SHARDS = next((tuple(map(int, x[8:].split('/'))) for x in sys.argv if x.startswith('--shard=')), (1, 1))
AD_HOSTS = ['securepubads.g.doubleclick.net', 'b.scorecardresearch.com', 'app.secureprivacy.ai']
HTML = """<!doctype html><title>Page</title><body style="margin:0">
<ins class="adsbygoogle box" id="ad" data-ad-slot="1">ad</ins><div class="floating-ad box">ad</div><div id="plain" class="story box">story</div>
<div class="mine box">mine</div><div class="card box"><b>Sponsored text</b></div><div class="card box" id="good"><b>News</b></div>
<a id="link" href="http://other.example/">link</a> <button id="two">two tabs</button> <button id="ad-tab">ad tab</button>
<script>
document.getElementById('two').onclick = () => { open('http://first.example/'); open('http://second.example/'); };
document.getElementById('ad-tab').onclick = () => open('http://ADTAB/');
window.load = (url) => fetch(url, { mode: 'no-cors' }).catch(() => {});
</script></body>"""
def product(name, links=1, label='', price='999 ₴'):
    """A product in a cell of its own, as in many shops: the cell keeps its place when only the product is hidden."""
    more = ''.join(f'<a href="/{name}/{i}">{i}</a> ' for i in range(1, links))
    return (f'<div class="cell" id="{name}"><span hidden>12345</span><div class="frame"><article><a href="/{name}"><h3>A product with the name {name}</h3></a>'
            f'<p>{price}</p>{more}<div><span>{label}</span></div></article></div></div>')


SHOP = ('<!doctype html><meta charset="utf-8"><title>x</title><body><style>.grid{display:grid;grid-template-columns:repeat(4,200px);grid-auto-rows:200px}.cell{position:relative}.frame{position:absolute;inset:0}</style>'
        '<main><h1>Shop</h1><div class="grid">' + product('few', 1, 'Реклама') + product('many', 7, 'Реклама') + product('free', 7, 'Реклама', 'no price')
        + ''.join(product(f'plain{i}', i) for i in (1, 2, 7, 8)) + product('word', 1, 'Реклама і маркетинг')
        + '</div><section id="alone">' + product('single', 1, 'Реклама').replace('class="cell"', 'class="cell" style="height:200px"') + '</section></main>')
results = []


def check(name, ok, note=''):
    results.append(bool(ok))
    print(f"{'ok  ' if ok else 'FAIL'} {name}{f' ({note})' if note != '' else ''}", flush=True)


class Site(BaseHTTPRequestHandler):
    ad_tab = ''
    visited = []  # what has really arrived here: a request can also be answered by the extension itself

    def do_GET(self):
        Site.visited.append('http://' + self.headers['Host'] + self.path)
        body = {
            '/wall': HTML + '<div id="wall" style="position:fixed;inset:0;background:#fff">Please disable your ad blocker</div>',
            '/paint': '<!doctype html><title>x</title><body><p>text</p><div class="ad-wrapper" id="box" style="width:300px;height:250px;background:red">ad</div>'
                      '<script>window.drawn = 0; const look = (n) => requestAnimationFrame(() => setTimeout(() => { if (box.offsetHeight) window.drawn = 1; if (n) look(n - 1); })); look(5)</script>',
            '/gaps': '''<!doctype html><title>x</title><body><p>text</p><style>div[id]{width:300px;height:250px;background:#eee}</style>
<div id="label" class="zq-adunit-top"><span>Advertisement</span><script>var x = 'a long script that nobody can see on the page, longer than any label';</script></div>
<div id="late" class="zqAdUnit"></div><div id="text" class="zq-adunit-top">A story about cats and dogs</div>
<div id="logo" class="zq-adunit-top"><svg width="90" height="90"></svg></div><div id="header" class="zq-header"></div>
<section style="display:grid;grid-template-columns:300px 300px"><div id="cell" class="zq-adunit-top"></div><div id="next">next</div></section>''',
            '/labels': '''<!doctype html><meta charset="utf-8"><title>x</title><body><style>.tile{width:300px;height:140px}.g{width:300px;height:250px}</style><nav><a href="/ads">Реклама</a></nav><main><h1>News</h1><div><div class="tile" id="normal"><a href="/normal"><h3>A headline about normal that is long enough</h3><p style="height:60px">Text</p></a></div><div class="tile" id="native"><a href="/native"><h3>A headline about native that is long enough</h3><p style="height:60px">Text</p></a><span>Sponsored by Verizon</span></div><div class="tile" id="deep"><a href="/deep"><h3>A headline about deep that is long enough</h3><p style="height:60px">Text</p></a><div><i>Anzeige</i></div></div><div class="tile" id="decoy"><a href="/decoy"><h3>A headline about decoy that is long enough</h3><p style="height:60px">Text</p></a><span style="display:none">Sponsored</span></div><div class="tile" id="initials"><a href="/initials"><h3>A headline about initials that is long enough</h3><p style="height:60px">Text</p></a><span>AD</span></div><div class="tile" id="topic"><a href="/topic"><h3>A headline about topic that is long enough</h3><p style="height:60px">Text</p></a><a href="/t">Реклама</a></div><div class="tile" id="talk"><a href="/talk"><h3>A headline about talk that is long enough</h3><p style="height:60px">Text</p></a><span>Sponsored content is a problem, says an expert</span></div></div><section class="g" id="blank"><div>PUBBLICITÀ</div></section><table><tr id="row"><td><a href="/1">A row of a table with some text</a></td><td><span>Promoted</span></td></tr></table></main><footer id="foot"><div class="g"><span>Реклама</span></div></footer>''',
            '/shop': SHOP,
            '/names': '<!doctype html><title>x</title>' + ''.join(f'<div class="{n}" id="{n}">box</div>' for n in ['ad-banner', 'ad-container', 'ad-placement', 'ad-box', 'adbox', 'banner-ad', 'banner_ad', 'advertisement', 'adsbygoogle', 'sponsored-content']) + '<div class="adsbox textads" id="trap-only">x</div><div id="text">text</div>',
            '/trap': HTML + '<a id="trap" href="http://trap.example/" style="position:fixed;inset:0;opacity:0"></a>',
        }.get(self.path.split('?')[0], HTML).replace('ADTAB', Site.ad_tab).encode()
        self.send_response(200)
        self.send_header('Content-Type', 'text/html')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *_):
        pass


def start(p, profile, rules):
    # Now and then the worker starts before Playwright is listening and is never reported: then once more.
    for attempt in range(4):
        context = p.chromium.launch_persistent_context(f'{profile}/{attempt}', channel='chromium', headless=True, viewport={'width': 1200, 'height': 800}, args=['--accept-lang=en-US' + (',de,ru' if 'engine' in PARTS else ''),
            f'--disable-extensions-except={ROOT}', f'--load-extension={ROOT}', f"--host-resolver-rules={','.join(rules)}"])
        for _ in range(50):
            if context.service_workers:
                return context, context.service_workers[0]
            context.pages[0].wait_for_timeout(100)
        context.close()
    raise SystemExit('The extension did not start')


def main():
    server = ThreadingHTTPServer(('127.0.0.1', 0), Site)
    server.handle_error = lambda *_: None  # a page that was left does not wait for its answer
    threading.Thread(target=server.serve_forever, daemon=True).start()
    rules = [f'MAP {host}:80 127.0.0.1:{server.server_port}' for host in ['*.example', *AD_HOSTS]]
    if OFFLINE:
        rules.append('MAP *:443 ~NOTFOUND')
    with sync_playwright() as p, tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        context, worker = start(p, profile, rules)
        errors = []
        worker.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        run = lambda code, arg=None: worker.evaluate(code, arg)
        set_ = lambda **change: run('(m) => setState(m)', change)
        wait = lambda ms: page.wait_for_timeout(ms)
        base = f"chrome-extension://{run('chrome.runtime.id')}/"

        ready = "chrome.storage.local.get(['applied', 'scripts', 'lists']).then((s) => !!s.applied && !!s.scripts && BASE.every((g) => s.lists?.[g]?.%s))"
        for _ in range(200):
            if run(ready % ('error' if OFFLINE else 'updated')):
                break
            time.sleep(0.25)
        check('the lists are in use', run(ready % ('error' if OFFLINE else 'updated')), f"{run('chrome.storage.local.get().then((s) => s.listRules)'):,} rules")
        page = context.new_page()

        def loads(url, site='news.example'):
            page.goto(f'http://{site}/')
            Site.visited.clear()
            page.evaluate('(url) => load(url)', url)
            return url in Site.visited

        ad, tracker, cookies = (f'http://{h}/x/a.js' for h in AD_HOSTS)
        shown = lambda selector: page.evaluate("(s) => { const e = document.querySelector(s); return !!e && getComputedStyle(e).display !== 'none'; }", selector)
        def opened(path='', site='news.example'):
            page.goto(f'http://{site}/{path}')
            wait(500)

        if 'blocking' in PARTS:
            # ---------- Requests ----------
            check('ads are blocked', not loads(ad))
            check('trackers are blocked', not loads(tracker))
            check('ordinary requests pass', loads('http://cdn.example/main.js'))
            for group, url in (('ads', ad), ('privacy', tracker), ('cookies', cookies)):
                others = {g: False for g in ('ads', 'privacy', 'cookies', 'annoyances', 'strict')}
                set_(groups={**others, group: True})
                on = loads(url)
                set_(groups=others)
                check(f'switch "{group}" works alone', not on and loads(url))
            set_(groups={g: True for g in ('ads', 'privacy', 'cookies', 'annoyances', 'strict')})
            page.goto('http://news.example/?id=7&utm_source=x&fbclid=y')
            check('clean links', page.url == 'http://news.example/?id=7', page.url)

            # ---------- Hiding ----------
            opened()
            check('ad boxes are hidden, the text stays', not shown('#ad') and not shown('.floating-ad') and shown('#plain'))
            page.evaluate("document.querySelector('#plain').insertAdjacentHTML('afterend', '<div class=\"sticky-ad\" id=\"later\">ad</div>')")
            page.evaluate("document.querySelector('#good').classList.add('adsbox', 'popunder-ad')")
            wait(600)
            check('ads added later are hidden', not shown('#later') and not shown('#good'))

            # ---------- Own filters ----------
            run("(text) => setFilters(text)", 'news.example##.mine\n||blocked.example^\nnews.example##.card:has-text(Sponsored)')
            opened()
            check('own filters: selector, address and text', not shown('.mine') and not shown('.card') and shown('#good') and not loads('http://blocked.example/a.js'))
            opened(site='other.example')
            check('own filters only for their site', shown('.mine'))
            run("(text) => setFilters(text)", '')
            opened()
            check('own filters removed', shown('.mine') and loads('http://blocked.example/a.js'))

            # ---------- Turning off ----------
            set_(site='news.example', siteAllowed=True)
            check('excluded site', loads(ad) and (opened() or shown('#ad')))
            check('other sites stay protected', not loads(ad, 'other.example'))
            set_(site='news.example', siteAllowed=False)
            check('site protected again', not loads(ad) and (opened() or not shown('#ad')))
            set_(enabled=False)
            check('protection off', loads(ad) and (opened() or shown('#ad')))
            set_(enabled=True)
            check('protection on', not loads(ad))
            set_(pause=0.02)
            paused = loads(ad)
            wait(1500)
            run('resumeIfDue()')
            check('pause ends by itself', paused and not loads(ad))

        if 'engine' in PARTS:
            # ---------- Reading filters ----------
            compiled = lambda text: run('(t) => compileSelector(modern(t))', text)
            steps = lambda text: (lambda x: x and json.loads(x)['steps'])(compiled(text))
            check('plain CSS stays as it is', compiled('div:has(> .ad):not(.b, .c)') == 'div:has(> .ad):not(.b, .c)')
            check('text inside of :has()', steps('a:has(p:has-text(Ad)) > b') == [['css', 'a'], ['if', [['css', 'p'], ['has-text', 'Ad']]], ['css', ' > b']], steps('a:has(p:has-text(Ad)) > b'))
            check('text inside of :not()', steps('a:not(:has-text(Ad))') == [['css', 'a'], ['if-not', [['has-text', 'Ad']]]], steps('a:not(:has-text(Ad))'))
            check('own style of a filter', compiled('div.x:style(top: 0)') == 'div.x{top: 0}' and compiled('div:style(background: url(x))') == '')
            check('names for the lookup', run("['a:not(.b, .c).d', '.x:not([style=\"a, b\"])', '.a, .b', '[data-ad=\"1\"]', 'div:not(.z)'].map(selectorToken)") == ['.d', '.x', '', '[data-ad', ''])
            made = run('''async (text) => { const r = await convertLists([text]); return { rules: r.rules, cosmetic: r.cosmetic, rejected: [...r.rejected] }; }''', '\n'.join([
                '||one.example^$script,3p', '||one.example^$third-party,script,badfilter', # another order and another name of the same options
                '||two.example^$script,domain=shop.*', '@@*$ghide,domain=calm.example|quiet.*', '/bait-$popup,3p', '*$popup,domain=pop.example',
                '||three.example^', '||three.example/lib.js$script,redirect-rule=noopjs', '||free.example/lib.js$script,redirect-rule=noopjs',
                "||four.example^$csp=script-src 'self'", '||five.example^$csp=report-uri /x', '/x[0-9]{9}/$script,to=com', 'six.example##.k {top: 0 !important}']))
            by = lambda key, value: [r for r in made['rules'] if value in json.dumps(r['condition'].get(key, ''))]
            check('$badfilter in any order', not by('requestDomains', 'one.example'))
            check('sites with any ending', by('requestDomains', 'two.example') and {'shop.com', 'shop.co.uk', 'shop.de'} <= set(by('requestDomains', 'two.example')[0]['condition']['initiatorDomains']))
            check('sites without general filters', made['cosmetic']['noGeneric'] == ['calm.example', 'quiet.*'], made['cosmetic']['noGeneric'])
            check('patterns for tabs', made['cosmetic']['popupRules'] == ['* pop.example -', '/bait- - 3'], made['cosmetic']['popupRules'])
            check('a stand-in only for what is blocked anyway', [r['condition']['urlFilter'] for r in made['rules'] if r['action']['type'] == 'redirect'] == ['||three.example/lib.js'])
            check('security policies', [r['condition']['requestDomains'] for r in made['rules'] if r['action']['type'] == 'modifyHeaders'] == [['four.example']])
            check('endings of addresses', by('requestDomains', 'com') and by('requestDomains', 'com')[0]['condition']['requestDomains'] == ['com'])
            check('a style next to its selector', made['cosmetic']['specific']['six.example'] == ['.k{top: 0 !important}'])
            made = run('''async (text) => { const r = await convertLists([text]); return { rules: r.rules, rejected: [...r.rejected] }; }''', '\n'.join([
                '||google-analytics.com^', '||google-analytics.com/analytics.js$script,redirect-rule=google-analytics_analytics.js',
                '||google-analytics.com/analytics.js$script,redirect=google-analytics_analytics.js,domain=named.example', '||scorecardresearch.com/beacon.js$script,redirect=scorecardresearch_beacon.js',
                '||pagead2.googlesyndication.com/pagead/js/adsbygoogle.js$script,xhr,redirect=googlesyndication_adsbygoogle.js',
                '||lib.example/x.js$script,redirect=noopjs', '@@||lib.example/x.js$script,redirect-rule,domain=broken.example', '@@*$redirect-rule,domain=all.example']))
            answers = [(r['action']['redirect']['extensionPath'][6:], r['condition']) for r in made['rules'] if r['action']['type'] == 'redirect']
            of = lambda name: [c for n, c in answers if n.startswith(name)]
            check('Analytics is blocked, with a stand-in only on sites named by a list', [c['initiatorDomains'] for c in of('google-analytics')] == [['named.example']] and not of('scorecard'), of('google-analytics'))
            check('ad blocker detection with AdSense gets an answer', sorted((c['resourceTypes'][0], c.get('requestMethods')) for c in of('googlesyndication')) == [('script', None), ('xmlhttprequest', ['head'])], of('googlesyndication'))
            check('sites where a stand-in does harm', of('noop.js')[0].get('excludedInitiatorDomains') == ['broken.example'] and all(c['excludedInitiatorDomains'] == ['all.example'] for c in of('googlesyndication')), of('noop.js'))
            tab = lambda line, url, opener='news.example': run('([l, u, o]) => matchesTabRule(readTabRules([l].flat()), u, o)', [line, url, opener])
            check('tabs by their address', tab('||bad.example^*go= - -', 'https://a.bad.example/x?go=1') and not tab('||bad.example^ - -', 'https://notbad.example/') and not tab('/x| - -', 'https://a.example/x?y')
                  and tab('* news.example -', 'https://any.example/') and not tab('* news.example -', 'https://any.example/', 'other.example') and not tab('* news.example -', 'https://www.news.example/')
                  and not tab(['/ad/ - -', '@||good.example^ - -'], 'https://good.example/ad/') and not tab('/ad/ ~news.example -', 'https://x.example/ad/'))

            # ---------- The same on pages ----------
            run("(text) => setFilters(text)", 'news.example##.card:has(b:has-text(Sponsored))\nnews.example##.story {color: rgb(1, 2, 3)}\n@@*$ghide,domain=calm.example')
            opened()
            check('a box by the text inside of it', not shown('#ad') and page.evaluate("getComputedStyle(document.querySelector('.card')).display") == 'none' and shown('#good'))
            check('the style of a filter is used', page.evaluate("getComputedStyle(document.querySelector('.story')).color") == 'rgb(1, 2, 3)')
            opened(site='calm.example')
            check('no general filters where they do harm', shown('#ad'))
            opened()
            run("(text) => setFilters(text)", '')

            # ---------- Empty places for ads ----------
            page.goto('http://news.example/gaps')
            look = lambda: page.evaluate("Object.fromEntries(['label', 'late', 'text', 'logo', 'header', 'cell', 'next'].map((i) => { const s = getComputedStyle(document.getElementById(i)); return [i, s.display === 'none' ? 'closed' : s.visibility]; }))")
            wait(500)
            before = look()
            wait(4500)
            after = look()
            check('empty places for ads are closed', set(before.values()) == {'visible'} and after['label'] == after['late'] == 'closed', after)
            check('boxes with something inside stay open', after['text'] == after['logo'] == after['header'] == after['next'] == 'visible', after)
            check('neighbours in a grid keep their place', after['cell'] == 'hidden' and page.evaluate("document.getElementById('next').offsetLeft") > 300, after)
            page.evaluate("document.getElementById('late').innerHTML = '<p>Something real has arrived here</p>'")
            wait(3500)
            check('a box that is filled later opens again', look()['late'] == 'visible')

            # ---------- Ads that are marked with a word ----------
            page.goto('http://news.example/labels')
            shown_ids = lambda: page.evaluate("[...document.querySelectorAll('[id]')].filter((e) => e.checkVisibility({ visibilityProperty: true })).map((e) => e.id)")
            wait(1500)
            got = shown_ids()
            check('cards marked as ads are hidden', not {'native', 'deep'} & set(got), got)
            wait(3500)
            got = shown_ids()
            check('a place with only the word is closed', 'blank' not in got, got)
            check('no card is hidden without a visible mark', {'normal', 'decoy', 'initials', 'topic', 'talk', 'row', 'foot'} <= set(got), got)
            page.evaluate("document.querySelector('#native span').textContent = 'By our editors'; document.querySelector('main').append(document.createElement('p'))")
            wait(4000)
            check('a card that is used again for something else comes back', 'native' in shown_ids())
            page.goto('http://shop.example/shop')
            wait(1500)
            got = shown_ids()
            check('a product marked as an ad is hidden with its cell, also one with many links', not {'few', 'many'} & set(got), got)
            check('other products and a list with a single card stay', {'free', 'plain1', 'plain2', 'plain7', 'plain8', 'word', 'alone'} <= set(got), got)
            page.goto('http://names.example/names')
            wait(1200)
            check('usual names of ad boxes are hidden, traps for ad blockers are not', shown_ids() == ['trap-only', 'text'], shown_ids())

            # ---------- YouTube: the answers of the server ----------
            answer = '[{"playerResponse":{"playerAds":[1],"videoDetails":{"videoId":"abc-_1"},"adPlacements" : [{"a":1}],"adSlots":[],"title":"\\"adSlots\\" ї😀","playerConfig":{"audioConfig":{"muteOnStart":true}}}},{"watchNextResponse":{"adBreakHeartbeatParams":"q"}}]'
            page.route('https://www.youtube.com/**', lambda r: r.fulfill(body=answer, content_type='application/json') if '/youtubei/' in r.request.url or '/other' in r.request.url
                       else r.fulfill(content_type='text/html', body='<!doctype html><script>var ytInitialPlayerResponse = {"adPlacements":[1],"adSlots":[2],"videoDetails":{"videoId":"v"}};</script><p>x</p>'))
            page.goto('https://www.youtube.com/watch?v=v')
            check('YouTube: no ads in the first video', page.evaluate("JSON.stringify(ytInitialPlayerResponse)") == '{"videoDetails":{"videoId":"v"}}')
            ask = '''async (path) => { const r = await fetch(path); const text = await r.text(); JSON.parse(text); return [text, r.url, r.type]; }'''
            text, url, kind = page.evaluate(ask, '/youtubei/v1/get_watch?x=1')
            check('YouTube: no ads in the next videos, the rest is untouched', not any(f'"{k}":' in text.replace('" :', '":') for k in ('playerAds', 'adPlacements', 'adSlots', 'adBreakHeartbeatParams'))
                  and 'ї😀' in text and '"muteOnStart"' in text and url.endswith('/youtubei/v1/get_watch?x=1') and kind == 'basic', text)
            check('YouTube: other answers are not changed', page.evaluate(ask, '/other')[0] == answer)
            source = (ROOT / 'youtube.js').read_text('utf-8')
            source = source[source.index('  const NAMES = new'):source.index('  function clean(')]
            page.goto('http://news.example/')
            check('YouTube: an answer may be cut anywhere', page.evaluate('''async (answer) => {
              const AD_KEYS = ['adPlacements', 'adSlots', 'playerAds', 'adBreakHeartbeatParams'], asked = new Map([['abc-_1', Date.now()]]);
              ''' + source + '''
              const pass = async (parts) => { const t = withoutAds(), w = t.writable.getWriter(), text = new Response(t.readable).text(); for (const x of parts) await w.write(x); await w.close(); return text; };
              const bytes = new TextEncoder().encode(answer), whole = await pass([bytes]);
              for (let i = 0; i <= bytes.length; i++) if (await pass([bytes.slice(0, i), bytes.slice(i)]) !== whole) return i;
              return await pass([...bytes].map((x) => Uint8Array.of(x))) === whole && !whole.includes('muteOnStart') && whole.includes('no_ads');
            }''', answer) is True)
            page.unroute('https://www.youtube.com/**')

            # ---------- Hidden before it is drawn ----------
            late = 0
            for i in range(8):
                page.goto(f'http://first-visit-{i}.example/paint')
                wait(250)
                late += page.evaluate('window.drawn')
            # The styles race against the first frame: measured 14 of 120 drawn, and 120 of 120 in version 3.7.0.
            check('usual ad boxes are mostly not drawn on a first visit', late <= 4, f'{late} of 8 were')

            # ---------- Lists without changes ----------
            if not OFFLINE:
                state = "chrome.storage.local.get(['lists', 'appliedRules']).then((s) => [BASE.map((g) => s.lists[g].changed), s.appliedRules, Math.min(...BASE.map((g) => s.lists[g].updated))])"
                before = run(state)
                run('updateOnce()')
                after = run(state)
                same = [a == b for a, b in zip(before[0], after[0])]
                # This browser asks for German and Russian pages: AdShield must not choose lists because of that.
                check('no list is turned on without the user', run("chrome.storage.local.get('subs').then((s) => s.subs ?? [])") == [])
                run("setSub({ ...CATALOG.find((c) => c.lang === 'id'), on: true })")
                chosen = run("chrome.storage.local.get('subs').then((s) => s.subs.map((x) => [x.url, x.on]))")
                run('updateOnce()')
                check('an update does not change the choice of lists', run("chrome.storage.local.get('subs').then((s) => s.subs.map((x) => [x.url, x.on]))") == chosen and len(chosen) == 1, chosen)
                run("setSub({ url: CATALOG.find((c) => c.lang === 'id').url, remove: true })")

                # ---------- A list that is gone from its address ----------
                check('every built-in list is found', run("Promise.all(BASE.map(async (g) => missingLists(g, await downloadGroup(g)))).then((x) => x.flat())") == [])
                lose = '''async ([dead, then]) => { const old = self.fetch; self.fetch = (u, o) => (dead.some((d) => String(u).includes(d)) ? Promise.resolve(new Response('', { status: 404 })) : old(u, o));
                  try { return await (then === 'size' ? downloadList(LIST_URLS.privacy[1], true, true).then((t) => t.length) : updateLists().then(() => chrome.storage.local.get('lists')).then((s) => [s.lists.privacy.rules, s.lists.privacy.error, s.lists.ads.error])); } finally { self.fetch = old; } }'''
                check('a list is taken from the second address when the first fails', run(lose, [['gitlab.com'], 'size']) > 1e6)
                full = run("chrome.storage.local.get('lists').then((s) => s.lists.privacy.rules)")
                rules_now, privacy_error, ads_error = run(lose, [['pro.plus.mini'], 'update'])
                check('a list that disappears is reported and its rules stay', rules_now == full and 'pro.plus.mini.txt' in (privacy_error or '') and not ads_error, [rules_now, full, privacy_error, ads_error])
                run("chrome.storage.local.get('lists').then((s) => { s.lists.privacy.updated -= 15 * 864e5; return chrome.storage.local.set({ lists: s.lists }); })")
                rules_now, privacy_error, _ = run(lose, [['pro.plus.mini'], 'update'])
                check('after two weeks the other lists are updated without it, and it is still reported', rules_now != full and 'pro.plus.mini.txt' in (privacy_error or ''), [rules_now, privacy_error])
                run('updateOnce()')
                check('a list that is back is used again', run("chrome.storage.local.get('lists').then((s) => [s.lists.privacy.rules, s.lists.privacy.error ?? null])") == [full, None])
                run('updateOnce()')
                again = "(async () => { let n = 0; const old = compileCustom; self.compileCustom = (g) => { n++; return old(g); }; try { await updateOnce(); } finally { self.compileCustom = old; } return n; })()"
                kept = run(again)
                run("setFilters('news.example##.changed-later')")
                check('regional and own filters are only converted after a change', [kept, run(again), run(again)] == [0, 1, 0])
                check('lists without changes are not converted again', sum(same) >= 2 and after[2] > before[2] and (not all(same) or before[1] == after[1]), same)

            # ---------- Actions for single sites, each run as on its page ----------
            code = (ROOT / 'scriptlets/run.js').read_text('utf-8')
            def acts(rules, script, site='act.example', after=''):
                page.goto(f'http://{site}/')
                page.evaluate(after or '0')
                page.evaluate('(code) => { (0, eval)(code); }', f"globalThis.adshieldFix = [{json.dumps(rules)}, {json.dumps([[site, list(range(len(rules)))]])}, []];\n{code}")
                return page.evaluate(script)
            check('clicks "reject" of a cookie banner', acts([['trusted-click-element', '.open, 50, #no', '!cookie:choice']], "new Promise((r) => setTimeout(() => r(window.log), 700))",
                  after="window.log = []; for (const [c, i] of [['open', 'a1'], ['x', 'no'], ['x', 'yes']]) { const b = document.createElement('button'); b.className = c; b.id = i; b.onclick = () => log.push(i); document.body.append(b); }") == ['a1', 'no'])
            check('no click after a choice was made', acts([['trusted-click-element', '#no', '!cookie:choice']], "new Promise((r) => setTimeout(() => r(window.log), 400))",
                  after="document.cookie = 'choice=1'; window.log = []; const b = document.createElement('button'); b.id = 'no'; b.onclick = () => log.push(1); document.body.append(b)") == [])
            check('changes an argument', acts([['trusted-replace-argument', 'JSON.parse', '0', 'repl:/"wall":true/"wall":false/', 'condition', 'wall']], "[JSON.parse('{\"wall\":true}').wall, JSON.parse('{\"a\":1}').a]") == [False, 1])
            check('changes an answer', acts([['trusted-replace-fetch-response', '"ads"', '"no"', 'data'], ['trusted-replace-xhr-response', '/story/g', 'tale', 'xhr']],
                  "(async () => { const x = new XMLHttpRequest(); x.open('GET', '/xhr', false); x.send(); return [(await (await fetch('/data')).text()), x.responseText.includes('tale'), (await (await fetch('/other')).text()).includes('story')]; })()")[1:] == [True, True])
            check('answers with a given length', acts([['prevent-fetch', 'adsbygoogle', 'length:2000'], ['trusted-prevent-xhr', 'vast', '<VAST/>']],
                  "(async () => { const x = new XMLHttpRequest(); x.open('GET', '/vast'); await new Promise((r) => { x.onload = r; x.send(); }); return [(await (await fetch('/adsbygoogle.js')).text()).length, x.responseText]; })()") == [2000, '<VAST/>'])

        if 'pages' in PARTS:
            # ---------- Tabs, traps and walls ----------
            Site.ad_tab = run("loadPopups().then((l) => l[0].split('\\n').find((d) => /^[a-z]{6,}\\.com$/.test(d)))")
            def opens(selector):
                opened()
                before = set(context.pages)
                page.click(selector)
                wait(2500)
                new = [x for x in context.pages if x not in before]
                addresses = [x.url for x in new]
                for x in new:
                    x.close()
                return addresses
            left = opens('#two')
            check('one click opens one tab', left == ['http://first.example/'], left)
            left = opens('#ad-tab')
            check('tab with an ad address is closed', not left, Site.ad_tab)
            page.goto('http://news.example/trap')
            wait(300)
            page.mouse.click(600, 600)
            wait(400)
            check('invisible link removed', page.url.endswith('/trap') and page.evaluate("!document.querySelector('#trap')"))
            page.goto('http://news.example/wall')
            wait(2600)
            check('wall removed', not shown('#wall'))

            # ---------- Fixes for single sites ----------
            # The first rules that set a constant, each on an invented page at the address of a real site.
            fixes = run("""async () => {
              const found = [];
              for (let i = 0; i < FIXES.ads.files; i++) {
                const text = await (await fetch(chrome.runtime.getURL(`scriptlets/${i}.js`))).text();
                const common = JSON.parse('[' + (await (await fetch(chrome.runtime.getURL('scriptlets/common.js'))).text()).split('push([')[1].split('\\n]);')[0] + ']');
                const at = text.indexOf('[[\\n'), [own, sites] = JSON.parse(text.slice(at).trim().slice(0, -1).replace(/\\[\\n+\\]/, '[]'));
                const rules = [...own, ...common];
                for (const [names, numbers] of sites) {
                  const rule = numbers.map((n) => rules[n]).find((r) => r[0] === 'set-constant' && r.length === 3 && /^[a-zA-Z_]{4,}$/.test(r[1]) && r[2] === 'true');
                  const site = rule && names.split(' ').find((n) => /^[a-z0-9-]+\\.com$/.test(n));
                  if (site) { found.push([site, rule[1]]); break; }
                }
              }
              return found;
            }""")
            works = []

            def answer(route):
                time.sleep(0.1)  # as fast as a near server. The fix is prepared while the page is on its way
                route.fulfill(body='<!doctype html><script>window.seen = true</script>', content_type='text/html')

            for site, name in fixes:
                page.route(f'**://{site}/**', answer)
                page.goto(f'https://{site}/')
                works.append(page.evaluate('(n) => window[n] === true', name))
            check('fixes run on their sites', len(works) > 5 and all(works), ', '.join(f'{s} {n}' for (s, n), ok in zip(fixes, works) if not ok) or len(works))
            opened()
            check('fixes stay away from other sites', page.evaluate("typeof adshieldFix === 'undefined'") and run("Object.keys(FIXES).every((g) => fixFiles(g, 'news.example') === null)"))

            # ---------- Element picker ----------
            run("async () => { const [tab] = await chrome.tabs.query({ url: '*://news.example/*' }); await startPicker(tab.id); }")
            wait(500)
            box = page.locator('.mine').bounding_box()
            page.mouse.click(box['x'] + 20, box['y'] + 5)
            wait(300)
            page.mouse.click(1120, 757)  # "Hide it": the last button of the panel in the corner
            wait(1500)
            saved = run("chrome.storage.local.get('myFilters').then((s) => s.myFilters ?? '')")
            check('element picker', 'news.example##' in saved and not shown('.mine'), saved.strip())

        if 'updates' in PARTS and not OFFLINE:
            # ---------- Daily updates ----------
            alarm = run("chrome.alarms.get('lists')")
            check('the lists are checked several times a day', alarm and alarm['periodInMinutes'] <= 360, alarm and alarm['periodInMinutes'])
            run('() => setSub({ ...CATALOG.find((c) => c.lang === "uk"), on: true })')

            # Makes the lists look older, lets the real alarm ring and tells which groups were downloaded again.
            def ring(hours, failed=''):
                old = run('''async ([hours, failed]) => {
                  await updating;
                  const time = Date.now() - hours * 3600000;
                  const { lists, subs } = await chrome.storage.local.get(['lists', 'subs']);
                  for (const g of BASE) lists[g] = { ...lists[g], updated: time, ...(g === failed && { error: 'no connection' }) };
                  await chrome.storage.local.set({ lists, subs: subs.map((s) => ({ ...s, updated: time })) });
                  await chrome.alarms.create('lists', { when: Date.now() + 500, periodInMinutes: 360 });
                  return time;
                }''', [hours, failed])
                new = '''async (old) => {
                  const { lists, subs, applied } = await chrome.storage.local.get(['lists', 'subs', 'applied']);
                  return !updating && applied ? [...BASE.filter((g) => lists[g].updated > old && !lists[g].error), ...subs.filter((s) => s.updated > old).map((s) => s.name)] : null;
                }'''
                wait(4000)
                for _ in range(120):
                    done = run(new, old)
                    if done is not None:
                        return done
                    wait(250)
                return 'not finished'

            everything = ['ads', 'privacy', 'cookies', 'annoyances', 'Ukrainian Ad Filter']
            fresh = ring(18)
            check('lists from 18 hours ago stay', fresh == [], fresh)
            fresh = ring(23.99)
            check('after a day all lists are downloaded again', fresh == everything, fresh)
            check('the new rules are in use', not loads(f'http://{AD_HOSTS[0]}/x/a.js') and loads('http://cdn.example/main.js'))
            fresh = ring(6, 'privacy')
            check('a failed download is repeated at the next check', fresh == everything, fresh)

        if 'lists' in PARTS:
            # ---------- Lists by language, backup ----------
            if not OFFLINE:
                bad = []
                for i, lang in enumerate(run('CATALOG.map((c) => c.lang)')):
                    if i % SHARDS != SHARD - 1:
                        continue
                    problem = run("""async (i) => {
                      const list = CATALOG[i];
                      try {
                        await setSub({ ...list, on: true });
                        const { listRules, skippedRules, subs } = await chrome.storage.local.get(['listRules', 'skippedRules', 'subs']);
                        const { error } = subs.find((s) => s.url === list.url);
                        return error ?? (skippedRules || !listRules ? `${skippedRules} rules too many` : '');
                      } catch (e) { return e.message; } finally { await setSub({ ...list, remove: true }); }
                    }""", i)
                    if problem:
                        bad.append(f'{lang}: {problem}')
                check('every regional list can be used', not bad, ', '.join(bad))
                run("""() => importBackup({ app: 'AdShield', settings: { enabled: true, sites: ['kept.example'], groups: { cookies: false } }, myFilters: 'a.example##.x', lang: 'de' })""")
                back = run("chrome.storage.local.get().then((s) => [s.sites, s.groups.cookies, s.groups.ads, s.myFilters, s.lang])")
                check('backup is restored', back == [['kept.example'], False, True, 'a.example##.x', 'de'], back)
                set_(groups={'cookies': True})

        if 'menu' in PARTS:
            # ---------- YouTube switches, statistics ----------
            set_(groups={'shorts': True, 'playables': True})
            ids = run('chrome.scripting.getRegisteredContentScripts().then((l) => l.map((s) => s.id))')
            check('YouTube and Twitch scripts are registered', {'youtube', 'twitch', 'shorts', 'playables'} <= set(ids), ids)
            set_(groups={'shorts': False, 'playables': False})

            # ---------- YouTube: sponsored parts of a video ----------
            check('the search for sponsors is off until it is chosen', 'sponsor' not in ids and run("getSettings().then((s) => [s.groups.sponsors, s.groups.sponsorsAuto])") == [False, False])
            # The database is played by the test. What it is asked is written down.
            run("""() => { self.asked = []; const old = self.fetch; self.fetch = (url, options) => {
              if (!String(url).startsWith(SPONSORS)) return old(url, options);
              asked.push([url, options.credentials, options.cache]);
              const part = (from, to, more) => ({ category: 'sponsor', actionType: 'skip', segment: [from, to], votes: 1, locked: 0, videoDuration: 40, ...more });
              return Promise.resolve(new Response(JSON.stringify([
                { videoID: 'otherVideo_', segments: [part(0, 39)] },
                { videoID: 'sponsored_1', segments: [part(8, 14), part(3, 9), part(20, 30, { votes: -1 }), part(20, 30, { category: 'intro' }), part(20, 30, { videoDuration: 90 }), part(33, 36)] },
              ])));
            }; }""")
            # A silent sound of 40 seconds stands in for the video.
            context.route('https://www.youtube.com/**', lambda r: r.fulfill(content_type='text/html', body="""<!doctype html><title>x</title><body><div id="movie_player" class="html5-video-player" style="position:relative;width:640px;height:360px" onclick="window.clicks = (window.clicks ?? 0) + 1"><video muted style="width:640px;height:360px"></video><div class="ytp-time-contents"><span class="ytp-time-current">0:00</span> / <span class="ytp-time-duration">0:40</span></div></div>
              <script>const b = new Uint8Array(44 + 320000).fill(128), d = new DataView(b.buffer); [[0, 'RIFF'], [8, 'WAVEfmt '], [36, 'data']].forEach(([i, t]) => [...t].forEach((c, k) => { b[i + k] = c.charCodeAt(0); }));
              d.setUint32(4, 320036, true); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); d.setUint32(40, 320000, true);
              const v = document.querySelector('video'); v.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); v.play();</script>"""))
            tube = context.new_page()
            at = lambda: tube.evaluate("document.querySelector('video').currentTime")
            to = lambda t: (tube.evaluate("(t) => { document.querySelector('video').currentTime = t; }", t), tube.wait_for_timeout(700))
            label = lambda: tube.evaluate("document.querySelector('.adshield-skip')?.textContent ?? ''")
            tube.goto('https://www.youtube.com/watch?v=sponsored_1')
            tube.wait_for_timeout(500)
            check('nothing is asked while the switch is off', run('asked') == [] and label() == '')
            set_(groups={'sponsors': True})  # the tab is already open
            tube.wait_for_timeout(800)
            to(1)
            before = label()
            to(4)
            check('the button appears in a sponsored part only', [before, label()] == ['', 'Skip sponsor'], [before, label()])
            digest = hashlib.sha256(b'sponsored_1').hexdigest()
            check('the database gets four characters of a hash and nothing else', run('asked') == [[f'https://sponsor.ajay.app/api/skipSegments/{digest[:4]}', 'omit', 'no-store']], run('asked'))
            tube.click('.adshield-skip')
            tube.wait_for_timeout(500)
            check('one click goes to the end, over parts that overlap', 14 <= at() < 16 and label() == '' and tube.evaluate('window.clicks ?? 0') == 0, [at(), label()])
            to(4)
            tube.evaluate("document.querySelector('video').addEventListener('seeking', (e) => { e.target.currentTime = 5; }, { once: true })")
            tube.click('.adshield-skip')
            tube.wait_for_timeout(900)
            check('a skip that the player takes back is repeated', 14 <= at() < 16, at())
            to(4)
            check('who goes back sees the button again', label() == 'Skip sponsor')
            to(22)
            check('rejected parts, other kinds and times of another cut are left out', label() == '')
            to(34)
            tube.evaluate("document.querySelector('#movie_player').classList.add('ad-showing')")
            tube.wait_for_timeout(600)
            check('no button during an ad of YouTube', label() == '')
            tube.evaluate("document.querySelector('#movie_player').classList.remove('ad-showing')")
            tube.evaluate("history.pushState({}, '', '/watch?v=otherVideo_')")
            to(35)
            other = label()
            tube.evaluate("history.pushState({}, '', '/')")  # the small player goes on
            to(5)
            check('every video has its own parts, also in the small player', [other, label()] == ['Skip sponsor'] * 2, [other, label()])
            set_(groups={'sponsorsAuto': True})
            tube.goto('https://www.youtube.com/watch?v=sponsored_1')
            tube.wait_for_timeout(4200)
            check('a sponsored part is skipped by itself', at() >= 14 and label() == 'Sponsor skipped · Undo', [at(), label()])
            to(5)
            check('it is skipped every time, also after going back', at() >= 14 and label() == 'Sponsor skipped · Undo', [at(), label()])
            check('the length is shown without the parts', tube.evaluate("document.querySelector('.ytp-time-duration').textContent") == '0:26')
            to(16)
            to(12)
            check('a step back from behind a part goes on in front of it', at() < 3, at())
            to(15)
            to(39)
            to(5)
            tube.click('.adshield-skip')
            tube.wait_for_timeout(700)
            check('"undo" goes back and it is not skipped again', 3 <= at() < 6 and label() == 'Skip sponsor', [at(), label()])
            set_(groups={'sponsors': False, 'sponsorsAuto': False})
            tube.wait_for_timeout(800)
            check('the switch works in open tabs', label() == '', label())
            check('the player shows its own length again', tube.evaluate("document.querySelector('.ytp-time-duration').textContent") == '0:40')
            set_(groups={'sponsors': True}, site='youtube.com', siteAllowed=True)
            count = run('asked.length')
            tube.reload()
            tube.wait_for_timeout(1000)
            check('nothing is asked on an excluded site', run('asked.length') == count)
            set_(groups={'sponsors': False}, site='youtube.com', siteAllowed=False)
            tube.close()
            context.unroute('https://www.youtube.com/**')
            loads(ad)
            wait(500)
            opened()
            wait(1500)
            stats = run('flushStats().then(loadStats)')
            check('blocked requests are counted', stats['total'] > 0, stats['total'])

            # ---------- Menu and dashboard ----------
            problems = []
            view = context.new_page()
            view.on('pageerror', lambda e: problems.append(str(e)))
            view.on('console', lambda m: problems.append(m.text) if m.type == 'error' else None)
            languages = run('Object.keys(LANGS)')
            for lang in languages:
                run('(lang) => chrome.storage.local.set({ lang })', lang)
                for name in ('popup', 'options'):
                    view.goto(f'{base}ui/{name}.html')
                    view.wait_for_timeout(250)
                    if view.evaluate("document.documentElement.lang") != lang or 'undefined' in view.inner_text('body'):
                        problems.append(f'{name} in {lang}')
            check(f'menu and dashboard in {len(languages)} languages', not problems, '; '.join(problems[:3]))
            run("chrome.storage.local.set({ lang: 'en' })")
            view.goto(f'{base}ui/options.html#protection')
            view.wait_for_timeout(400)
            view.locator('#page-protection #groups input').nth(1).click(force=True)
            view.wait_for_timeout(1500)
            check('a switch in the dashboard is saved', run('getSettings().then((s) => s.groups.privacy)') is False)
            set_(groups={'privacy': True})
            chips = view.locator('#regional button').count()
            check('all regional lists are offered', chips == run('CATALOG.length'), chips)

        expected = [e for e in errors if not (OFFLINE and 'Failed to load' in e)]
        check('no errors in the service worker', not expected, '; '.join(expected[:3]))
        context.close()
    server.shutdown()
    print(f'{sum(results)} of {len(results)} passed')
    sys.exit(0 if all(results) else 1)


if __name__ == '__main__':
    main()
