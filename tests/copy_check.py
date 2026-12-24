"""Looks for copies of AdShield on GitHub and reports them as issues. See docs/copy-check.md.

1. Search: all public repositories with "adshield" in their name, all forks of this one, and everything that
   was changed in the last days and looks like an ad blocker or a browser extension, whatever its name is.
2. Compare: their code is read in memory, never saved or run. The result is the share of our own code found there.
   Comments, spaces, quotes and punctuation do not count. Every release is compared, so copies of old versions are found too.
3. Report: a repository with 90% or more gets one issue here. Closing the issue settles it for good.

To run it locally (only prints the report):
    python tests/copy_check.py
"""
import io
import json
import os
import re
import subprocess
import sys
import tarfile
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

from report import DARK, GREEN, GREY, RED, badge, details, header, meter, pie, publish

ROOT = Path(__file__).resolve().parent.parent
REPO = os.environ.get('GITHUB_REPOSITORY', 'vensemble/adshield')
TOKEN = os.environ.get('GITHUB_TOKEN', '')
THRESHOLD = float(os.environ.get('THRESHOLD', '90'))  # percent: from here on an issue is opened
DAYS = float(os.environ.get('DAYS') or 1.5)  # how far back the wide search looks: more than the time between two runs
SHOW_FROM = 20  # percent: from here on a repository is listed in the report
LABEL = 'possible-copy'
WORDS = 7  # length of the compared pieces
MAX_REPO_KB, MAX_FILE, MAX_TOTAL = 200_000, 2_000_000, 60_000_000

# The wide search. Millions of names contain "ad", so only recently changed repositories are looked at:
# a new copy is always among them on the day it is uploaded.
WIDE = [
    'adblock OR adblocker OR "ad blocker" OR "block ads" OR ublock in:name,description,topics',
    'ad OR ads in:name language:JavaScript',
    'topic:chrome-extension',
    'topic:browser-extension',
    '"chrome extension" OR "browser extension" OR "manifest v3" in:name,description language:JavaScript',
]
# Names from our code that hardly occur anywhere else. They find copies under any name, also older ones.
SIGNATURES = ['judgeNavigation returnFromAd', 'limitReloads skipAd', 'selectorsFor expandToken hostKeys']

# Only code written for AdShield. The data and the numbered scriptlets come from public filter lists.
OWN = re.compile(r'(?:[\w-]+\.(?:js|css)|ui/[\w-]+\.(?:js|css|html)|scriptlets/run\.js)$')
CODE = re.compile(r'\.(?:[cm]?[jt]sx?|css|html?)$', re.I)
# Texts in quotes are matched first, so that "https://..." is not taken for a comment.
COMMENT = re.compile(r'''("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|/\*.*?\*/|<!--.*?-->|//[^\n]*''', re.S)


def pieces(text):
    words = re.findall(r'[\w$]+', COMMENT.sub(lambda m: m[1] or ' ', text))
    return {hash(tuple(words[i:i + WORDS])) for i in range(len(words) - WORDS + 1)}


def marks_of(files):
    """The longest function names: a quick look for them saves the slow comparison of thousands of other projects."""
    names = set(re.findall(r'\bfunction (\w{8,})', '\n'.join(files.values())))
    return set(sorted(names, key=lambda n: (-len(n), n))[:20])


def compare(versions, files):
    """The version of ours that is closest to the given files: (percent, version, files copied almost completely)."""
    theirs = set().union(*(pieces(text) for name, text in files.items() if CODE.search(name)))
    best = (0.0, '', [])
    for version, own in versions.items():
        everything = set().union(*own.values())
        percent = 100 * len(everything & theirs) / len(everything)
        if percent > best[0]:
            best = (percent, version, [n for n, p in own.items() if p and len(p & theirs) / len(p) >= 0.9])
    return best


# ---------- Our own versions ----------

def own_versions():
    """The code of every release and of today: {version: {file: text}}."""
    current = {f.relative_to(ROOT).as_posix(): f for f in ROOT.rglob('*') if f.is_file()}
    versions = {'current': {n: f.read_text('utf-8') for n, f in current.items() if OWN.match(n)}}
    try:
        tags = subprocess.run(['git', 'tag'], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split()
    except (OSError, subprocess.CalledProcessError):
        tags = []  # a downloaded folder without history
    for tag in tags:
        archive = subprocess.run(['git', 'archive', tag], cwd=ROOT, capture_output=True, check=True).stdout
        with tarfile.open(fileobj=io.BytesIO(archive)) as tar:
            own = {m.name: tar.extractfile(m).read().decode('utf-8') for m in tar if m.isfile() and OWN.match(m.name)}
        if own:
            versions[tag] = own
    return versions


# ---------- GitHub ----------

def api(path, data=None):
    request = urllib.request.Request('https://api.github.com' + path, headers={
        'Accept': 'application/vnd.github+json', 'User-Agent': 'adshield-copy-check',
        **({'Authorization': f'Bearer {TOKEN}'} if TOKEN else {})},
        data=json.dumps(data).encode() if data is not None else None)
    for attempt in range(4):
        try:
            with urllib.request.urlopen(request, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            limited = e.code == 429 or (e.code == 403 and (e.headers.get('x-ratelimit-remaining') == '0' or e.headers.get('retry-after')))
            if attempt == 3 or not (limited or e.code >= 500):
                raise
            # GitHub allows 30 searches a minute (10 without a token) and says when to go on.
            now = parsedate_to_datetime(e.headers['date']).timestamp()  # the clock of this computer may be wrong
            if not limited:
                wait = 5
            elif e.headers.get('retry-after'):
                wait = float(e.headers['retry-after'])
            elif e.headers.get('x-ratelimit-remaining') == '0':
                wait = float(e.headers.get('x-ratelimit-reset') or now + 60) - now
            else:
                wait = 60  # no time given: GitHub asks to wait at least a minute
            if wait > 120:
                raise
            time.sleep(max(2, wait + 2))


def every_page(path, pick=lambda page: page, pages=10):
    found = []
    for n in range(1, pages + 1):
        page = pick(api(f'{path}{"&" if "?" in path else "?"}per_page=100&page={n}'))
        found += page
        if len(page) < 100:
            break
    return found


def recent(query, start, end):
    """Everything changed between two moments. GitHub returns at most 1000 results, so a longer list is split by time."""
    span = f'{start:%Y-%m-%dT%H:%M:%SZ}..{end:%Y-%m-%dT%H:%M:%SZ}'
    path = '/search/repositories?per_page=100&q=' + urllib.parse.quote(f'{query} pushed:{span} size:<{MAX_REPO_KB}')
    first = api(path)
    if first['total_count'] > 1000 and end - start > timedelta(minutes=10):
        middle = start + (end - start) / 2
        return recent(query, start, middle) + recent(query, middle, end)
    found = first['items']
    for page in range(2, min(10, -(-first['total_count'] // 100)) + 1):
        found += api(f'{path}&page={page}')['items']
    return found


def is_ad_name(name):
    """GitHub also finds "admin" and "adventure" for "ad": MyAdBlock, ad-stop and noads are meant."""
    words = re.sub(r'([a-z])([A-Z])', r'\1 \2', name)
    return bool(re.search(r'(?<![a-z])(?:no|anti|block|stop|skip)?ads?(?![a-z])|ad.?(?:block|shield|guard|skip|stop|free)', words, re.I))


def by_signature():
    """Search in the code itself: (repositories, problem). It needs a token, and GitHub does not index every repository."""
    found = []
    for words in SIGNATURES if TOKEN else []:
        try:
            found += [i['repository'] for i in api('/search/code?per_page=100&q=' + urllib.parse.quote(words))['items']]
        except urllib.error.HTTPError as e:
            limits = {k: v for k, v in e.headers.items() if k.lower().startswith(('x-ratelimit', 'retry-after'))}
            print(f'Code search is not available: HTTP {e.code} {limits} {e.read()[:300]}', file=sys.stderr)
            return found, f'HTTP {e.code}'
    return found, '' if TOKEN else 'no token'


def candidates():
    query = urllib.parse.quote('adshield in:name fork:true')
    found = every_page(f'/search/repositories?q={query}&sort=updated', lambda page: page['items'])
    found += every_page(f'/repos/{REPO}/forks')
    by_code, problem = by_signature()
    found += by_code
    now = datetime.now(timezone.utc) + timedelta(minutes=5)
    for wide in WIDE:
        changed = recent(wide, now - timedelta(days=DAYS), now)
        found += [r for r in changed if is_ad_name(r['name'])] if wide.startswith('ad OR') else changed
    owner = REPO.split('/')[0].lower()
    return list({r['full_name']: r for r in found if r['owner']['login'].lower() != owner}.values()), problem


def download(name):
    """Text files of the default branch. The archive stays in memory and is never unpacked to the disk."""
    files, total = {}, 0
    request = urllib.request.Request(f'https://codeload.github.com/{name}/tar.gz/HEAD', headers={'User-Agent': 'adshield-copy-check'})
    with urllib.request.urlopen(request, timeout=60) as r, tarfile.open(fileobj=r, mode='r|gz') as tar:
        for m in tar:
            path = m.name.partition('/')[2]
            if not m.isfile() or m.size > MAX_FILE or 'node_modules/' in path:
                continue
            if CODE.search(path) or re.search(r'(?:^|/)(?:manifest\.json|LICEN[SC]E[^/]*|COPYING[^/]*|NOTICE[^/]*|README[^/]*)$', path, re.I):
                total += m.size
                if total > MAX_TOTAL:
                    break
                files[path] = tar.extractfile(m).read().decode('utf-8', 'replace')
    return files


def check(repo, versions, marks):
    result = {'name': repo['full_name'], 'fork': repo['fork'], 'percent': 0.0, 'version': '', 'copied': [], 'problem': ''}
    if repo.get('size', 0) > MAX_REPO_KB:
        return {**result, 'problem': f'too large ({repo["size"] // 1000} MB)'}
    try:
        files = download(repo['full_name'])
    except urllib.error.HTTPError as e:
        # 404: an empty repository, or one that was deleted in the meantime.
        return result if e.code == 404 else {**result, 'problem': f'HTTP {e.code}'}
    except (OSError, EOFError, tarfile.TarError) as e:
        return {**result, 'problem': type(e).__name__}
    code = '\n'.join(text for name, text in files.items() if CODE.search(name))
    if sum(m in code for m in marks) < 3:
        return result
    result['percent'], result['version'], result['copied'] = compare(versions, files)
    named = lambda pattern: '\n'.join(t for n, t in files.items() if re.search(pattern, n, re.I))
    result['license'] = 'GNU GENERAL PUBLIC LICENSE' in named(r'(?:^|/)(?:LICEN[SC]E|COPYING)[^/]*$').upper()
    result['credit'] = any(f'github.com/{REPO}'.lower() in t.lower() for t in files.values())
    result['title'] = bool(re.search(r'"(?:short_)?name"\s*:\s*"[^"]*adshield', named(r'(?:^|/)manifest\.json$'), re.I))
    return result


# ---------- Report ----------

def issue_text(r):
    yes = lambda ok: '✅ yes' if ok else '⚠️ not found'
    return f"""<!-- copy-check: {r['name'].lower()} -->
**{r['percent']:.0f}%** of the code of AdShield ({r['version']}) was found in https://github.com/{r['name']}.

| | |
|---|---|
| Marked as a fork on GitHub | {'yes' if r['fork'] else 'no'} |
| GPL license text kept | {yes(r['license'])} |
| Link to this project kept | {yes(r['credit'])} |
| Uses the name AdShield in its manifest | {'⚠️ yes' if r['title'] else 'no'} |
| Files copied almost completely | {', '.join(f'`{n}`' for n in r['copied']) or 'none'} |

This is an automatic comparison, not an accusation. The license allows copies that follow [NOTICE.md](https://github.com/{REPO}/blob/main/NOTICE.md) and [TRADEMARKS.md](https://github.com/{REPO}/blob/main/TRADEMARKS.md), so please look at the repository before you act.

Close this issue when it is settled: the same repository will not be reported again.
"""


def open_issues(copies):
    """One issue per repository. Closed ones count as well."""
    known = {m for i in every_page(f'/repos/{REPO}/issues?state=all&labels={LABEL}')
             for m in re.findall(r'<!-- copy-check: (\S+) -->', i['body'] or '')}
    opened = []
    for r in copies:
        if r['name'].lower() not in known:
            issue = api(f'/repos/{REPO}/issues', {
                'title': f'Possible copy: {r["name"]} ({r["percent"]:.0f}%)', 'body': issue_text(r),
                'labels': [LABEL], 'assignees': [REPO.split('/')[0]]})  # the owner gets a notification
            opened.append(issue['html_url'])
    return opened


def main():
    texts = own_versions()
    versions = {v: {n: pieces(t) for n, t in files.items()} for v, files in texts.items()}
    marks = set().union(*(marks_of(files) for files in texts.values()))
    repos, no_code_search = candidates()
    with ThreadPoolExecutor(12) as pool:
        results = sorted(pool.map(lambda r: check(r, versions, marks), repos), key=lambda r: -r['percent'])
    copies = [r for r in results if r['percent'] >= THRESHOLD]
    failed = [r for r in results if r['problem']]
    opened = open_issues(copies) if TOKEN and copies else []

    shown = [r for r in results if r['percent'] >= SHOW_FROM]
    rows = ''.join(f"| [{r['name']}](https://github.com/{r['name']}) | {meter(r['percent'], 15)} | {r['version']} | {'yes' if r['fork'] else 'no'} |\n" for r in shown)
    title = f"{len(copies)} possible cop{'y' if len(copies) == 1 else 'ies'} found" if copies else 'No copies found'
    groups = {f'Below {SHOW_FROM}%': len(results) - len(shown) - len(failed), f'{SHOW_FROM}% to {THRESHOLD:.0f}%': len(shown) - len(copies),
              f'{THRESHOLD:.0f}% or more': len(copies), 'Not checked': len(failed)}
    table = '| Repository | Our code found there | Closest version | Fork |\n|---|---|---|---|\n' + rows if rows else f'No repository contains {SHOW_FROM}% or more of our code.\n'
    publish(header('report-copies', title, not copies) + f"""{badge('repositories', f'{len(results):,}')} {badge('copies', len(copies), RED if copies else GREEN)} {badge('versions compared', len(versions), GREY)}

{pie('How much of our code was found', groups, (DARK, GREEN, RED, GREY)) if results else ''}### 🔎 Similar repositories
{table}
{f'> [!WARNING]{chr(10)}> The search in the code did not work this time ({no_code_search}). Renamed copies are found only if they were changed recently.{chr(10)}{chr(10)}' if no_code_search else ''}### 📬 New issues
{''.join(f'- {url}' + chr(10) for url in opened) or 'None.' + chr(10)}
{details(f'Not checked: {len(failed)}', ''.join(f"- {r['name']}: {r['problem']}" + chr(10) for r in failed[:30]) + (f'- and {len(failed) - 30} more' if len(failed) > 30 else '')) if failed else ''}{details('How this works', f'The wide search covered the last {DAYS:g} days. A copy is not a violation by itself: see [docs/copy-check.md](https://github.com/{REPO}/blob/main/docs/copy-check.md).')}""")
    # A check that could not look at most of the repositories proves nothing.
    sys.exit(1 if not results or len(failed) > len(results) / 2 else 0)


if __name__ == '__main__':
    main()
