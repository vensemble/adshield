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
# Fixes for single sites, by the switch that turns them on: (start of the file names, number of files)
FIXES = {'ads': ('', 24), 'cookies': ('c', 16), 'annoyances': ('a', 8)}
COMMON_FROM = 4  # a rule used in so many files of the first group is kept in common.js

# Runs in the service worker. uBlock Origin lists also bring fixes for single sites.
CONVERT = """async ([group, before]) => {
  LIST_URLS[group] = LIST_URLS[group].filter((url) => !url.startsWith(HAGEZI));
  const texts = await downloadGroup(group);
  const { rules, cosmetic } = await convertLists(texts, 0, before ? await downloadGroup(before) : []);
  const own = (text) => new Set(before ? text.split('\\n').filter((line) => !skip.has(line)) : text.split('\\n'));
  const skip = new Set(before ? (await downloadGroup(before)).flatMap((text) => text.split('\\n')) : []);
  const fixes = texts.map((text) => [...own(text)].filter((line) => line.includes('#+js(')).join('\\n'));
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
    rest = {k: cosmetic[k] for k in ('always', 'globalExcept', 'noHide', 'noGeneric', 'popupRules')}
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
    'trusted-rpfr': 'trusted-replace-fetch-response', 'replace-fetch-response': 'trusted-replace-fetch-response',
    'trusted-rpla': 'trusted-replace-argument',
}
# These sites have an own script here (youtube.js) or answers that are too large to be searched each time.
NO_REPLACE = re.compile(r'(?:^|\.)(?:youtube|youtube-nocookie|facebook)\.')
FIX = re.compile(r'^(.*?)#(@?)#\+js\((.*)\)$')
SITE = re.compile(r'^[a-z0-9_.-]+(?:\.\*)?$')


# The lists also close cookie banners by agreeing to everything. AdShield never does that for its user: it only presses
# buttons that say no, or yes to what is necessary. Everything unclear is left out, and such a banner is only hidden.
REFUSES = re.compile(r'reject|den[yi]|declin|refus|rifiut|rechaz|necess|essential|ablehn|disagree|disallow|notwendig|without|opt-?out|bntno|btn_no|odm[ií]t|weiger|-rall-|no, thank|do not sell', re.I)
AGREES = re.compile(r'accept|allow|agree|grant|consent(?:ed|given)|akzept|zustimm|accett|acept|aceit', re.I)
AGREED = re.compile(r'^(?:accept\w*|allow\w*|agree\w*|grant\w*|consent\w*|gived?|given|all|yes)$', re.I)
# What a site may only do with consent, and a value that gives it: {"necessary":true,"marketing":true}.
EXTRAS = r'(?:market|analy|statist|advert|\bads?\b|ad_|target|track|perform|preferen|personal|social|third|optional|functional|profil|measure)'
ON = r'(?:true|1|yes|y|on|ok|allow\w*|accept\w*|grant\w*|agree\w*)'
GIVES_MORE = re.compile(EXTRAS + r'[\w\s.-]*(?:["\']|%22)?\s*(?::|=|%3A|%3D)\s*(?:["\']|%22)?' + ON + r'\b', re.I)
IS_ON = re.compile('^' + ON + '$', re.I)


def gives_consent(arguments):
    name, *rest = arguments
    if name == 'trusted-click-element':
        return not REFUSES.search(rest[0])
    if re.search(r'set-(?:cookie|local-storage-item|session-storage-item)', name) and len(rest) > 1:
        key, value = rest[:2]
        if GIVES_MORE.search(value) or (IS_ON.match(value) and re.search(EXTRAS, key, re.I) and not REFUSES.search(key)):
            return True
        if REFUSES.search(value) or REFUSES.search(key):
            return False
        return bool(AGREED.match(value) or AGREES.search(value) or (IS_ON.match(value) and re.search('consent|opt-?_?in\b|' + AGREES.pattern, key, re.I)))
    return 'accept' in ' '.join(rest).lower() and name == 'replace-node-text'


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


def file_of(site, files):
    """The same choice as in fixFiles() in background.js."""
    p = site.split('.')
    return js_hash(p[-3] if len(p) > 2 and len(p[-1]) == 2 and len(p[-2]) <= 3 else p[-2]) % files


def build_fixes(texts, group):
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
            if arguments[0] not in known or (group == 'cookies' and not m[2] and gives_consent(arguments)):
                continue
        for site in m[1].split(','):
            site = site.strip()
            # "~site" is an exception, "site>>" means the frames of a site.
            target = never if m[2] or site[:1] == '~' else fixes
            site = site.removeprefix('~')
            if not SITE.match(site) or '.' not in site or not (arguments or target is never):
                continue
            if arguments and arguments[0].startswith('trusted-replace-') and NO_REPLACE.search(site):
                continue
            if arguments not in target[site]:
                target[site].append(arguments)
    return fixes, never


def save_fixes(group, texts):
    prefix, files = FIXES[group]
    fixes, never = build_fixes(texts, group)
    write = lambda name, text: (ROOT / 'scriptlets' / name).write_text(text, 'utf-8', newline='\n')
    used = defaultdict(dict)  # number of the file -> its rules, in order
    count = Counter()
    for site, rules in sorted(fixes.items()):
        for text in map(compact, rules):
            if text not in used[file_of(site, files)]:
                used[file_of(site, files)][text] = True
                count[text] += 1
    common = sorted(text for text, n in count.items() if n >= COMMON_FROM) if group == 'ads' else []
    head = '// Generated from the uBlock Origin filter lists (GPL-3.0) by tools/build_lists.py - do not edit.\n'
    if group == 'ads':
        write('common.js', head + '// Rules used in many of the numbered files. Read by run.js together with one of them.\n'
              'globalThis.adshieldFix.push([\n' + ',\n'.join(common) + '\n]);\n')
    shared = set(common)
    for number in range(files):
        own = [text for text in used[number] if text not in shared]
        place = {text: i for i, text in enumerate(own + common)}
        parts = []
        for source in (fixes, never):
            groups = defaultdict(list)
            for site, rules in sorted(source.items()):
                if file_of(site, files) != number:
                    continue
                # An exception without a rule in these files has nothing to except. -1 stands for all rules.
                numbers = tuple(place[compact(r)] if r else -1 for r in rules if not r or compact(r) in place)
                if numbers:
                    groups[numbers].append(site)
            parts.append(compact([[' '.join(names), numbers] for numbers, names in groups.items()]))
        write(f'{prefix}{number}.js', head + '// Read by run.js, which is always inserted right after this file.\n'
              'globalThis.adshieldFix = [[\n' + ',\n'.join(own) + '\n], ' + ', '.join(parts) + '];\n')
    hashes = sorted({js_hash(site) & 0xffffff for site in fixes})
    print(f'scriptlets/{prefix}*.js: {sum(map(len, fixes.values())):,} fixes for {len(fixes):,} sites')
    return ' '.join(base36(b - a) for a, b in zip([0, *hashes], hashes))


def save_all_fixes(texts):
    for old in (ROOT / 'scriptlets').glob('*[0-9].js'):
        old.unlink()
    sites = {g: save_fixes(g, texts[g]) for g in FIXES}
    (ROOT / 'scriptlets/sites.js').write_text(
        "'use strict';\n// Generated by tools/build_lists.py: which sites have fixes in the numbered files. Their names are in those files;\n"
        '// here are only the last 24 bits of hash(name), sorted, each as the difference to the one before.\n'
        '// Two names with the same bits do no harm: the file is then loaded, and it has nothing for that site.\n'
        'const FIXES = {\n' + ''.join(f"  {g}: {{ prefix: '{FIXES[g][0]}', files: {FIXES[g][1]}, sites: '{sites[g]}' }},\n" for g in FIXES) + '};\n'
        '// Read when the first page is opened. A sorted array takes a tenth of the memory of a set.\n'
        'function fixedSites(group) {\n'
        '  const list = FIXES[group];\n'
        "  if (typeof list.sites === 'string') {\n"
        '    let sum = 0;\n'
        "    list.sites = Uint32Array.from(list.sites.split(' '), (step) => (sum += parseInt(step, 36)));\n"
        '  }\n'
        '  return list.sites;\n'
        '}\n', 'utf-8', newline='\n')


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
    save_all_fixes({'ads': done['ads']['fixes'] + done['privacy']['fixes'], 'cookies': done['cookies']['fixes'], 'annoyances': done['annoyances']['fixes']})
    print('rules:', {g: len(rules[g]) for g in GROUPS})

    with Browser() as browser:
        read = browser.run(READ_BACK)
    assert comparable(rules, cosmetic) == comparable(read['rules'], read['cosmetic']), 'the extension reads something else from the new files'
    print('The extension reads exactly the same lists from the new files.')


if __name__ == '__main__':
    main()
