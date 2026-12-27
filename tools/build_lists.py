"""Refreshes the lists that are shipped with AdShield: data/ and scriptlets/.

The lists are downloaded and converted by the extension itself in a real Chromium, so the built-in copy is made by the
same code as the weekly updates. At the end the extension reads the new files, and the result must be the same as before.

The two HaGeZi lists are left out of the copy: they are larger than everything else together, and a new installation
downloads them a few seconds later anyway.

    pip install playwright
    playwright install chromium
    python tools/build_lists.py
"""
import json
import lzma
import re
import tempfile
from collections import Counter, defaultdict
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
GROUPS = ['ads', 'privacy', 'cookies', 'annoyances']
DOMAIN_KEYS = ['requestDomains', 'excludedRequestDomains', 'initiatorDomains', 'excludedInitiatorDomains']
FIX_FILES = 24
COMMON_FROM = 4  # a rule used in so many of them is kept in common.js

# Runs in the service worker. uBlock Origin lists of the first two groups also bring fixes for single sites.
CONVERT = """async ([group, before]) => {
  LIST_URLS[group] = LIST_URLS[group].filter((url) => !url.startsWith(HAGEZI));
  const texts = await downloadGroup(group);
  const { rules, cosmetic } = await convertLists(texts, 0, before ? await downloadGroup(before) : []);
  const fixes = ['ads', 'privacy'].includes(group) ? texts.filter((_, i) => LIST_URLS[group][i].startsWith(UBO)) : [];
  return JSON.stringify({ rules, cosmetic, fixes });
}"""
READ_BACK = """async () => {
  const rules = {};
  for (const g of BASE) rules[g] = await readBundled(g);
  return JSON.stringify({ rules, cosmetic: await readBundledCosmetic() });
}"""

compact = lambda value: json.dumps(value, separators=(',', ':'), ensure_ascii=False)
is_whole = lambda rule: rule['action']['type'] == 'block' and set(rule['condition']) == {'requestDomains'} and rule['priority'] == 1


class Browser:
    """A new profile with the extension. Its own first update is switched off."""

    def __enter__(self):
        self.playwright = sync_playwright().start()
        self.profile = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        # Now and then the worker starts before Playwright is listening and is never reported: then once more.
        for attempt in range(4):
            self.context = self.playwright.chromium.launch_persistent_context(
                f'{self.profile.name}/{attempt}', channel='chromium', headless=True,
                args=[f'--disable-extensions-except={ROOT}', f'--load-extension={ROOT}'])
            for _ in range(50):
                if self.context.service_workers:
                    self.worker = self.context.service_workers[0]
                    return self
                self.context.pages[0].wait_for_timeout(100)
            self.context.close()
        raise SystemExit('The extension did not start')

    def run(self, code, argument=None):
        return json.loads(self.worker.evaluate(code, argument))

    def __exit__(self, *_):
        self.context.close()
        self.profile.cleanup()
        self.playwright.stop()


# ---------- Lists ----------

def save(name, text):
    data = text.encode()
    packed = min((lzma.compress(data, lzma.FORMAT_ALONE, filters=[{
        'id': lzma.FILTER_LZMA1, 'preset': 9 | lzma.PRESET_EXTREME, 'dict_size': 1 << 23, 'lc': lc, 'lp': 0, 'pb': 0,
    }]) for lc in (3, 4)), key=len)
    (ROOT / 'data' / f'{name}.lzma').write_bytes(packed)
    print(f'data/{name}.lzma: {len(data):,} -> {len(packed):,} bytes')


def fold(names):
    out, last = [], ''
    for name in sorted(names):
        same = 0
        while same < min(len(name), len(last), 25) and name[same] == last[same]:
            same += 1
        out.append(chr(65 + same) + name[same:])
        last = name
    return ''.join(out)


def pack_domains(users):
    groups = defaultdict(list)
    for domain in set().union(*users.values()):
        name, end = domain.rsplit('.', 1)
        groups[''.join(u for u in users if domain in users[u]), end].append(name)
    return '\n'.join(f'{who} {end} {fold(names)}' for (who, end), names in sorted(groups.items()))


def pack_rules(rules, shared):
    lines = defaultdict(list)
    for rule in rules:
        cond = dict(rule['condition'])
        url_filter = cond.pop('urlFilter', None)
        if shared and is_whole(rule):  # its domains are in the other file
            cond['requestDomains'] = ['*']
        for key in DOMAIN_KEYS:
            if key in cond:
                cond[key] = ' '.join(cond[key])
        text = compact({'action': rule['action'], 'priority': rule['priority'], 'condition': cond})
        lines[text, url_filter is None].append(url_filter or '')
    return '\n'.join(text if none else f"{text}\t{' '.join(sorted(filters))}" for (text, none), filters in sorted(lines.items()))


def pack_sites(sites):
    by_selector, by_hosts = defaultdict(list), defaultdict(list)
    for host, selectors in sites.items():
        for selector in selectors:
            by_selector[selector].append(host)
    for selector, hosts in by_selector.items():
        by_hosts[' '.join(sorted(hosts))].append(selector)
    order = sorted(by_hosts.items(), key=lambda x: (sorted(x[1]), x[0]))
    return {'selectors': '\n\n'.join('\n'.join(sorted(s)) for _, s in order), 'sites': '\n'.join(hosts for hosts, _ in order)}


def pack_cosmetic(cosmetic):
    index = '\n'.join(token if selectors == [token] else '\t'.join([token, *selectors]) for token, selectors in cosmetic['index'].items())
    rest = {k: cosmetic[k] for k in ('always', 'globalExcept', 'noHide', 'noGeneric')}
    return {**rest, 'index': index, 'specific': pack_sites(cosmetic['specific']), 'except': pack_sites(cosmetic['except'])}


def comparable(rules, cosmetic):
    """The same in any order. A site whose selectors were all taken back by exceptions counts as no site."""
    order = lambda c: {k: {x: sorted(y) for x, y in v.items() if y} if isinstance(v, dict) else sorted(v) for k, v in c.items()}
    sort = lambda rule: json.dumps({**rule, 'condition': {k: sorted(v) if isinstance(v, list) else v for k, v in rule['condition'].items()}}, sort_keys=True)
    return {g: sorted(map(sort, rules[g])) for g in GROUPS}, {g: order(cosmetic[g]) for g in GROUPS}


# ---------- Fixes for single sites ----------

ALIASES = {
    'set': 'set-constant', 'trusted-set': 'set-constant', 'trusted-set-constant': 'set-constant',
    'acs': 'abort-current-script', 'acis': 'abort-current-script', 'abort-current-inline-script': 'abort-current-script',
    'aopr': 'abort-on-property-read', 'aopw': 'abort-on-property-write', 'aost': 'abort-on-stack-trace',
    'aeld': 'prevent-addEventListener', 'addEventListener-defuser': 'prevent-addEventListener',
    'rmnt': 'remove-node-text', 'rpnt': 'replace-node-text', 'trusted-rpnt': 'replace-node-text', 'trusted-replace-node-text': 'replace-node-text',
    'nostif': 'prevent-setTimeout', 'nosiif': 'prevent-setInterval', 'norafif': 'prevent-requestAnimationFrame',
    'nowoif': 'prevent-window-open', 'window.open-defuser': 'prevent-window-open', 'no-fetch-if': 'prevent-fetch', 'no-xhr-if': 'prevent-xhr',
    'ra': 'remove-attr', 'rc': 'remove-class', 'cookie-remover': 'remove-cookie',
    'nano-sib': 'nano-setInterval-booster', 'adjust-setInterval': 'nano-setInterval-booster',
    'nano-stb': 'nano-setTimeout-booster', 'adjust-setTimeout': 'nano-setTimeout-booster',
}
FIX = re.compile(r'^(.*?)#(@?)#\+js\((.*)\)$')
SITE = re.compile(r'^[a-z0-9_.-]+(?:\.\*)?$')


def split_arguments(text):
    """'a, b\\, c, "d, e"' -> ['a', 'b, c', 'd, e']"""
    out, i = [], 0
    while True:
        quoted = re.compile(r'\s*(["\'`])((?:\\.|(?!\1).)*)\1\s*(,|$)').match(text, i)
        if quoted:
            out.append(quoted[2].replace('\\' + quoted[1], quoted[1]))
        else:
            plain = re.compile(r'((?:\\.|[^,\\])*)(,|$)').match(text, i) or re.compile(r'(.*)($)').match(text, i)
            out.append(plain[1].replace('\\,', ',').strip())
        m = quoted or plain
        if not m[m.lastindex]:
            break
        i = m.end()
    while out and not out[-1]:
        out.pop()
    return out


def js_hash(text):
    h = 0
    for c in text:
        h = (h * 31 + ord(c)) & 0xffffffff
    return h


def base36(n):
    digits = ''
    while n or not digits:
        n, d = divmod(n, 36)
        digits = '0123456789abcdefghijklmnopqrstuvwxyz'[d] + digits
    return digits


def file_of(site):
    """The same choice as in fixFiles() in background.js."""
    p = site.split('.')
    return js_hash(p[-3] if len(p) > 2 and len(p[-1]) == 2 and len(p[-2]) <= 3 else p[-2]) % FIX_FILES


def build_fixes(texts):
    known = set(re.findall(r"^    '?([a-zA-Z][\w.-]*)'?(?=\(|: )", (ROOT / 'scriptlets/run.js').read_text('utf-8').split('const S = {')[1].split('\n  };')[0], re.M))
    fixes, never = defaultdict(list), defaultdict(list)
    lines = dict.fromkeys(line.strip() for text in texts for line in text.split('\n'))
    for line in lines:
        m = FIX.match(line)
        if not m or line[0] == '!':
            continue
        arguments = split_arguments(m[3])
        if arguments:
            name = arguments[0].removesuffix('.js')
            arguments[0] = ALIASES.get(name, name)
            if arguments[0] not in known:
                continue
        for site in m[1].split(','):
            site = site.strip()
            # "~site" is an exception, "site>>" means the frames of a site.
            target = never if m[2] or site[:1] == '~' else fixes
            site = site.removeprefix('~')
            if not SITE.match(site) or '.' not in site or not (arguments or target is never):
                continue
            if arguments not in target[site]:
                target[site].append(arguments)
    return fixes, never


def save_fixes(texts):
    fixes, never = build_fixes(texts)
    folder = ROOT / 'scriptlets'
    for old in folder.glob('[0-9]*.js'):
        old.unlink()
    used = defaultdict(dict)  # number of the file -> its rules, in order
    count = Counter()
    for site, rules in sorted(fixes.items()):
        for text in map(compact, rules):
            if text not in used[file_of(site)]:
                used[file_of(site)][text] = True
                count[text] += 1
    common = sorted(text for text, files in count.items() if files >= COMMON_FROM)
    head = '// Generated from the uBlock Origin filter lists (GPL-3.0) by tools/build_lists.py - do not edit.\n'
    write = lambda name, text: (folder / name).write_text(text, 'utf-8', newline='\n')
    write('common.js', head + '// Rules used in many of the numbered files. Read by run.js together with one of them.\n'
          'globalThis.adshieldFix.push([\n' + ',\n'.join(common) + '\n]);\n')
    for number in range(FIX_FILES):
        own = [text for text in used[number] if count[text] < COMMON_FROM]
        place = {text: i for i, text in enumerate(own + common)}
        parts = []
        for source in (fixes, never):
            groups = defaultdict(list)
            for site, rules in sorted(source.items()):
                if file_of(site) != number:
                    continue
                # An exception without a rule in these files has nothing to except. -1 stands for all rules.
                numbers = tuple(place[compact(r)] if r else -1 for r in rules if not r or compact(r) in place)
                if numbers:
                    groups[numbers].append(site)
            parts.append(compact([[' '.join(names), numbers] for numbers, names in groups.items()]))
        write(f'{number}.js', head + '// Read by run.js, which is always inserted right after this file and common.js.\n'
              'globalThis.adshieldFix = [[\n' + ',\n'.join(own) + '\n], ' + ', '.join(parts) + '];\n')
    hashes = sorted({js_hash(site) & 0xffffff for site in fixes})
    steps = [b - a for a, b in zip([0, *hashes], hashes)]
    write(
        'sites.js', "'use strict';\n// Generated by tools/build_lists.py: which sites have fixes in the numbered files. Their names are in those files;\n"
        '// here are only the last 24 bits of hash(name), sorted, each as the difference to the one before.\n'
        '// Two names with the same bits do no harm: the file is then loaded, and it has nothing for that site.\n'
        f"const FIX_FILES = {FIX_FILES};\nconst FIXED_SITES = new Set();\n"
        "'" + ' '.join(map(base36, steps)) + "'\n"
        "  .split(' ').reduce((sum, step) => { sum += parseInt(step, 36); FIXED_SITES.add(sum); return sum; }, 0);\n")
    print(f'scriptlets/: {sum(map(len, fixes.values())):,} fixes for {len(fixes):,} sites')


# ---------- Everything together ----------

def main():
    with Browser() as browser:
        browser.worker.evaluate('updateLists = async () => {}')
        done = {g: browser.run(CONVERT, [g, 'cookies' if g == 'annoyances' else None]) for g in GROUPS}
    rules = {g: done[g]['rules'] for g in GROUPS}
    cosmetic = {g: done[g]['cosmetic'] for g in GROUPS}
    whole = {g: next((r['condition']['requestDomains'] for r in rules[g] if is_whole(r)), []) for g in GROUPS[:2]}
    save('domains', pack_domains({'a': set(whole['ads']), 'p': set(whole['privacy']), 'u': set(cosmetic['ads']['popups']), 'v': set(cosmetic['privacy']['popups'])}))
    save('rules', '\n\n'.join(pack_rules(rules[g], g in whole) for g in GROUPS))
    save('cosmetic', compact({g: pack_cosmetic(cosmetic[g]) for g in GROUPS}))
    save_fixes([text for g in GROUPS for text in done[g]['fixes']])
    print('rules:', {g: len(rules[g]) for g in GROUPS})

    with Browser() as browser:
        read = browser.run(READ_BACK)
    assert comparable(rules, cosmetic) == comparable(read['rules'], read['cosmetic']), 'the extension reads something else from the new files'
    print('The extension reads exactly the same lists from the new files.')


if __name__ == '__main__':
    main()
