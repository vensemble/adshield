"""Checks that AdShield keeps ads out of Twitch, in a real Chromium.

1. Scenarios: a small copy of Twitch, made of invented answers, plays every case that matters: an ad before
   the stream, an ad in the middle, ads in the spare sessions as well, errors, sponsors and ad boxes.
   Nothing is sent to Twitch, so the result is always the same.
2. Live (only with --live): real channels are opened without and with AdShield at the same time. The player is
   asked to be of the kind that gets ads most often. If Twitch shows no ads during the run, it proves nothing,
   and the report says so.

To run it locally:
    pip install playwright
    playwright install chromium
    python tests/twitch_test.py [--live] [channel ...]
"""
import json
import re
import sys
import tempfile
import threading
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright

from report import GREEN, GREY, RED, badge, header, publish

ROOT = Path(__file__).resolve().parent.parent
ARGS = ['--autoplay-policy=no-user-gesture-required', '--mute-audio']
SCRIPT = 'https://assets.twitch.tv/assets/amazon-ivs-wasmworker.min-test.js'
START = datetime(2026, 1, 1, tzinfo=timezone.utc)
FIRST = 5000  # number of the live piece at the edge of the stream when a scenario begins


# ---------- The copy of Twitch ----------

# The player: loads the list of qualities, then the list of pieces a few times, and hands over what it got.
WORKER = """onmessage = async ({ data: { channel, polls } }) => {
  const get = async (url) => { const r = await fetch(url); return { text: await r.text(), url: r.url, status: r.status }; };
  const master = await get(`https://usher.ttvnw.net/api/v2/channel/hls/${channel}.m3u8?sig=main&token=main&parent_domains=example.com&play_session_id=main&supported_codecs=h264`);
  const list = master.text.split('\\n').filter((l) => l.startsWith('https:'))[0];
  const seen = [];
  const started = performance.now();
  for (let i = 0; i < polls; i++) seen.push({ ...await get(list), asked: list });
  postMessage({ seen, ms: performance.now() - started });
};"""
PAGE = """<!doctype html><title>Twitch</title><body>
<div class="headliner-ad box">ad</div><div data-a-target="directory-banner-ad-slot" class="box">ad</div>
<div class="stream-display-ad__wrapper box">ad</div><div class="channel-skins-overlay__background box">ad</div>
<a class="side-nav-card__link side-nav-card__link--sponsored box">ad</a>
<div class="adsbox stream-display-ad__wrapper keep">decoy</div><div class="video-player keep">video</div>
<a class="side-nav-card__link side-nav-card__link--promoted-followed keep">followed</a><a class="side-nav-card__link keep">channel</a>
<script>
window.play = (channel, polls) => new Promise((done) => {
  const worker = new Worker(URL.createObjectURL(new Blob([`importScripts('%s')`])));
  worker.onmessage = (e) => { worker.terminate(); done(e.data); };
  worker.postMessage({ channel, polls });
});
window.ask = (name) => fetch('https://gql.twitch.tv/gql', { method: 'POST', body: JSON.stringify([{ operationName: name }]) }).then((r) => r.json());
</script></body>""" % SCRIPT
API = {
    'ChannelSkins': {'channel': {'id': '1', 'sponsorships': [{'advertiser': 'x'}]}, 'user': {'login': 'a'}},
    'FeaturedContentCarouselStreams': {'featuredStreams': [{'isSponsored': True, 'id': 'paid'}, {'isSponsored': False, 'id': 'normal'}]},
    'Shelves': {'shelves': {'edges': [{'node': {'content': {'edges': [
        {'sourceType': 'SPONSORED', 'id': 'paid'}, {'sourceType': 'RECOMMENDED', 'promotionsCampaignID': '7', 'id': 'paid'},
        {'sourceType': 'RECOMMENDED', 'promotionsCampaignID': '', 'id': 'normal'}]}}}]}},
    'ChatList_Badges': {'badges': [{'id': 'normal', 'isSponsored': True}]},
}


def pieces(first, count, title='live', at=None):
    out = []
    for n in range(first, first + count):
        date = START + timedelta(seconds=2 * (n if at is None else at + n - first))
        out += [f"#EXT-X-PROGRAM-DATE-TIME:{date.isoformat(timespec='milliseconds').replace('+00:00', 'Z')}",
                f'#EXTINF:2.000,{title}', f"https://pieces.hls.ttvnw.net/v1/segment/{'live' if title == 'live' else 'ad'}-{n}"]
    return out


def playlist(number, live, parts, ad):
    head = ['#EXTM3U', '#EXT-X-VERSION:3', '#EXT-X-TARGETDURATION:5', f'#EXT-X-MEDIA-SEQUENCE:{number}']
    head += [f'#EXT-X-TWITCH-LIVE-SEQUENCE:{live}'] if live is not None else []
    head += ['#EXT-X-DATERANGE:ID="stitched-ad-1",CLASS="twitch-stitched-ad",DURATION=15.2'] if ad else []
    return '\n'.join([*head, *parts, ''])


class Twitch:
    """Answers the requests. Every channel name is a scenario; poll = how often this session was asked for its list."""

    def __init__(self):
        self.polls, self.tokens, self.usher, self.lock = {}, [], [], threading.Lock()

    def lists(self, channel, kind, poll, edge):
        clean = playlist(edge, edge, pieces(edge, 6), False)
        before = playlist(0, None, pieces(0, 4, 'Amazon|1', at=edge), True)  # only the ad so far
        after = playlist(poll, edge, pieces(edge, 6), False)  # this session has numbers of its own
        middle = playlist(edge, edge, pieces(edge, 3) + pieces(900, 3, 'Amazon|1', at=edge + 3), True)
        resumed = playlist(edge, edge, pieces(edge, 2) + pieces(900, 3, 'Amazon|1', at=edge + 2) + pieces(edge + 5, 3), True)
        main = kind == 'main'
        if channel == 'clean': return clean
        if channel == 'preroll': return clean if not main else before if poll < 3 else after
        if channel == 'midroll': return clean if not main or poll < 2 or poll > 4 else middle
        if channel == 'chain': return before if main or kind in ('popout', 'site') else clean
        if channel == 'lowquality': return clean if kind == 'autoplay' else before
        if channel == 'allads': return clean if main and poll < 1 else middle if poll < 3 else resumed
        if channel == 'nothing': return before
        if channel == 'refused': return middle
        return clean

    def answer(self, route):
        request, url = route.request, urlsplit(route.request.url)
        cors = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*'}
        def send(text, status=200, kind='text/plain'): route.fulfill(status=status, body=text, content_type=kind, headers=cors)
        if request.method == 'OPTIONS': return send('')
        if request.url == SCRIPT: return send(WORKER, kind='text/javascript')
        if url.hostname == 'www.twitch.tv': return send(PAGE, kind='text/html')
        if url.hostname == 'gql.twitch.tv':
            body = json.loads(request.post_data)
            if isinstance(body, list):
                name = body[0]['operationName']
                return send(json.dumps([{'data': API[name], 'extensions': {'operationName': name}}]), kind='application/json')
            v = body['variables']
            self.tokens.append((v['login'], v['playerType'], {k.lower() for k in request.all_headers()}))
            if v['login'] == 'refused': return send('{"errors":[]}', 500)
            return send(json.dumps({'data': {'streamPlaybackAccessToken': {'value': v['playerType'], 'signature': 'spare'}}}), kind='application/json')
        if url.hostname == 'usher.ttvnw.net':
            channel, query = re.search(r'/hls/(\w+)\.m3u8', url.path)[1], parse_qs(url.query)
            kind = query['token'][0]
            self.usher.append((channel, kind, query))
            sizes = [(360, 30)] if kind == 'autoplay' else [(1080, 60), (720, 60), (360, 30)]
            return send('#EXTM3U\n' + ''.join(
                f'#EXT-X-STREAM-INF:BANDWIDTH=1,RESOLUTION={h * 16 // 9}x{h},CODECS="avc1.64002A,mp4a.40.2",FRAME-RATE={f}.000,STABLE-VARIANT-ID="{h}p{f}"\n'
                f'https://eu.playlist.ttvnw.net/v1/playlist/{channel}-{kind}-{h}.m3u8\n' for h, f in sizes))
        if url.hostname == 'eu.playlist.ttvnw.net':
            channel, kind, _ = url.path.split('/')[-1].split('-')
            with self.lock:
                poll = self.polls.get((channel, kind), -1) + 1
                self.polls[(channel, kind)] = poll
                edge = FIRST + self.polls.get((channel, 'main'), 0)  # all sessions show the same moment of the stream
            return send(self.lists(channel, kind, poll, edge))
        return send('', 404)


# ---------- Reading the results ----------

def has_ad(text):
    return 'segment/ad-' in text or 'stitched-ad' in text


def right_numbers(texts):
    """Every live piece must always have the same number, and the numbers must never go back."""
    last = 0
    for text in texts:
        first = re.search(r'segment/live-(\d+)', text)
        if not first:
            continue
        number = int(re.search(r'MEDIA-SEQUENCE:(\d+)', text)[1])
        if number != int(first[1]) or number < last:
            return False
        last = number
    return True


def scenarios(browser_context, worker):
    twitch = Twitch()
    browser_context.route('**/*', twitch.answer)
    page = browser_context.new_page()
    page.goto('https://www.twitch.tv/test')
    page.wait_for_timeout(500)
    results = []
    check = lambda name, ok, note='': results.append((name, bool(ok), note))
    names = {'clean': 4, 'preroll': 7, 'midroll': 7, 'chain': 4, 'lowquality': 3, 'allads': 6, 'nothing': 2, 'refused': 3}
    played = page.evaluate("(names) => Promise.all(Object.entries(names).map(async ([n, p]) => [n, await play(n, p)])).then(Object.fromEntries)", names)
    texts = {n: [s['text'] for s in r['seen']] for n, r in played.items()}
    kinds = lambda n: [k for c, k, _ in twitch.tokens if c == n]
    live = lambda n: all('segment/live-' in t for t in texts[n])

    check('A stream without ads is left alone', live('clean') and right_numbers(texts['clean']) and not kinds('clean'), 'no extra requests')
    check('Ad before the stream: replaced at once', not any(map(has_ad, texts['preroll'])) and live('preroll'))
    check('Back to the first session without a jump', right_numbers(texts['preroll']), 'numbers of the pieces stay in order')
    check('Ad in the middle of the stream', not any(map(has_ad, texts['midroll'])) and live('midroll') and right_numbers(texts['midroll']))
    check('Spare session with an ad: the next one is taken', not any(map(has_ad, texts['chain'])) and live('chain') and kinds('chain') == ['popout', 'site', 'mobile_web'])
    check('Low quality is the last resort', not any(map(has_ad, texts['lowquality'])) and live('lowquality') and kinds('lowquality')[-1] == 'autoplay')
    check('Ads everywhere: cut out', not any(map(has_ad, texts['allads'])) and live('allads') and right_numbers(texts['allads']))
    check('Nothing but an ad: the player waits calmly', not any(map(has_ad, texts['nothing'])) and played['nothing']['ms'] >= 2000, f"{played['nothing']['ms'] / 1000:.1f} s for 2 requests")
    check('Twitch refuses spare sessions: ads are cut out', not any(map(has_ad, texts['refused'])) and live('refused'))
    check('The player sees its own addresses', all(s['url'] == s['asked'] and s['status'] == 200 for r in played.values() for s in r['seen']))
    spare = [q for _, k, q in twitch.usher if k != 'main']
    check('Spare sessions are signed out', twitch.tokens and not any({'authorization', 'cookie'} & h for _, _, h in twitch.tokens)
          and all('parent_domains' not in q and q['play_session_id'] != ['main'] and q['supported_codecs'] == ['h264'] for q in spare), 'no account, no cookies')

    skins, streams, shelves, other = (page.evaluate('(n) => ask(n)', n)[0]['data'] for n in API)
    ids = [s['id'] for s in streams['featuredStreams']] + [e['id'] for e in shelves['shelves']['edges'][0]['node']['content']['edges']]
    check('Sponsors and paid places are removed', skins['channel']['sponsorships'] is None and ids == ['normal', 'normal'] and other == API['ChatList_Badges'])
    shown = "(c) => [...document.querySelectorAll(c)].filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.className)"
    check('Ad boxes are hidden, the rest stays', page.evaluate(shown, '.box') == [] and len(page.evaluate(shown, '.keep')) == 4,
          f"visible ads: {page.evaluate(shown, '.box')}")

    worker.evaluate('setState({ enabled: false })')
    page.reload()
    page.wait_for_timeout(300)
    off = page.evaluate("play('nothing', 1)")['seen'][0]['text']
    check('Protection turned off: Twitch is not touched', has_ad(off), 'the same ad is back')
    worker.evaluate('setState({ enabled: true })')
    page.close()
    browser_context.unroute('**/*')
    return results


# ---------- The real Twitch ----------

FORCE_ADS = """(() => { const f = window.fetch; window.fetch = function (u, o) {
  if (typeof o?.body === 'string' && o.body.includes('PlaybackAccessToken')) o = { ...o, body: o.body.replace(/"playerType":"[^"]+"/g, '"playerType":"embed"') };
  return f.call(this, u, o); }; })()"""
CHANNELS = """fetch('https://gql.twitch.tv/gql', { method: 'POST', headers: { 'Client-ID': 'kimne78kx3ncx6brgo4mv6wki5h1ko' },
  body: JSON.stringify({ query: 'query{streams(first:3){edges{node{broadcaster{login}}}}}' }) }).then((r) => r.json())
  .then((j) => j.data.streams.edges.map((e) => e.node.broadcaster.login))"""
STATE = """() => { const v = document.querySelector('.video-player video'); return { time: v?.currentTime ?? 0, height: v?.videoHeight ?? 0,
  ad: Boolean(document.querySelector('[data-a-target="video-ad-label"], [data-a-target="video-ad-countdown"]')) }; }"""
WATCH = 50  # seconds: an ad before the stream takes 15 to 30


def watch(contexts, channels):
    """contexts: {name: context}. All pages run at the same time."""
    pages = []
    for name, context in contexts.items():
        context.add_init_script(FORCE_ADS)
        for channel in channels:
            page = context.new_page()
            run = {'name': name, 'channel': channel, 'page': page, 'offered': 0, 'states': []}
            def note(response, run=run):
                if '.playlist.ttvnw.net/' in response.url:
                    try: run['offered'] += 'stitched-ad' in response.text()
                    except Exception: pass  # the page has moved on
            page.on('response', note)
            page.goto(f'https://www.twitch.tv/{channel}', wait_until='domcontentloaded')
            pages.append(run)
    end = time.time() + WATCH
    while time.time() < end:
        for run in pages:
            run['states'].append((time.time(), run['page'].evaluate(STATE)))
        pages[0]['page'].wait_for_timeout(1000)
    rows = []
    for run in pages:
        s = run['states']
        playing = next((i for i, (_, x) in enumerate(s) if x['time'] > 0), None)
        stalled = 0 if playing is None else max(0, (s[-1][0] - s[playing][0]) - (s[-1][1]['time'] - s[playing][1]['time']))
        rows.append({'name': run['name'], 'channel': run['channel'], 'offered': run['offered'], 'ad': sum(x['ad'] for _, x in s) * WATCH / len(s),
                     'played': s[-1][1]['time'], 'stalled': stalled, 'height': s[-1][1]['height']})
    return rows


# ---------- Report ----------

def start(playwright, profile, extension):
    load = [f'--disable-extensions-except={ROOT}', f'--load-extension={ROOT}'] if extension else []
    context = playwright.chromium.launch_persistent_context(profile, channel='chromium', headless=True, args=[*ARGS, *load], viewport={'width': 1280, 'height': 800})
    if not extension:
        return context, None
    worker = context.service_workers[0] if context.service_workers else context.wait_for_event('serviceworker')
    for _ in range(120):  # the script is registered after the first start
        if worker.evaluate("chrome.storage.local.get('scripts').then((s) => !!s.scripts)"):
            return context, worker
        time.sleep(0.25)
    raise SystemExit('The extension did not start')


def main():
    live, channels = '--live' in sys.argv, [a for a in sys.argv[1:] if not a.startswith('--')]
    sys.stdout.reconfigure(encoding='utf-8')
    rows = []
    with sync_playwright() as p, tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as one, tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as two:
        context, worker = start(p, one, True)
        results = scenarios(context, worker)
        if live:
            plain, _ = start(p, two, False)
            if not channels:
                page = plain.new_page()
                page.goto('https://www.twitch.tv/robots.txt')
                channels = page.evaluate(CHANNELS)[:2]
                page.close()
            rows = watch({'without': plain, 'with': context}, channels)
            plain.close()
        context.close()

    failed = [r for r in results if not r[1]]
    table = '\n'.join(f"| {'✅' if ok else '❌'} | {name} | {note} |" for name, ok, note in results)
    text = header('report-blocking', f'Twitch: {len(results) - len(failed)} of {len(results)} scenarios passed', not failed)
    text += f"{badge('scenarios', f'{len(results) - len(failed)} of {len(results)}', RED if failed else GREEN)}\n\n| | Scenario | |\n|:---:|---|---|\n{table}\n\n"
    live_failed = False
    if live:
        without, with_ = ([r for r in rows if r['name'] == n] for n in ('without', 'with'))
        offered = sum(r['ad'] > 0 for r in without)
        live_failed = any(r['ad'] > 0 or r['played'] < WATCH / 3 for r in with_)
        text += f"### 📡 Real Twitch, {WATCH} seconds\n{badge('live', 'failed' if live_failed else 'no ads seen' if offered else 'no ads offered', RED if live_failed else GREEN if offered else GREY)}\n\n"
        text += '| Channel | AdShield | Seconds of ads | Seconds played | Seconds stalled | Quality |\n|---|---|---|---|---|---|\n'
        text += ''.join(f"| {r['channel']} | {'🛡️ on' if r['name'] == 'with' else '🚪 off'} | {r['ad']:.0f} | {r['played']:.0f} | {r['stalled']:.1f} | {r['height']}p |\n" for r in rows)
        if not offered:
            text += '\nTwitch showed no ads without AdShield either, so this part proves nothing today.\n'
    publish(text + '\n')
    sys.exit(1 if failed or live_failed else 0)


if __name__ == '__main__':
    main()
