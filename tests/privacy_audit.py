"""Checks the privacy promises of AdShield in a real Chromium.

1. Network: every request made by the extension is recorded while pages are opened, a form is filled in
   and the lists are updated. Only plain downloads from the hosts of the filter lists are allowed.
2. Storage: afterwards nothing that the extension saved may contain the visited address or the typed text.
3. Code: no remote code, no synced storage and no access to cookies or history.

To run it locally:
    pip install playwright
    playwright install chromium
    python tests/privacy_audit.py
"""
import json
import os
import re
import sys
import tempfile
from pathlib import Path
from urllib.parse import urlsplit

os.environ['PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS'] = '1'  # shows the requests of the service worker
from playwright.sync_api import sync_playwright

from report import DARK, GREEN, GREY, RED, badge, details, header, pie, publish

ROOT = Path(__file__).resolve().parent.parent
LIST_HOSTS = {'easylist.to', 'secure.fanboy.co.nz', 'raw.githubusercontent.com', 'gitlab.com', 'codeberg.org'}
SITE = 'private-site-4711.example'
SECRET = 'my-secret-text-4711'
PAGE = f"""<!doctype html><title>{SECRET}</title><body>
<ins class="adsbygoogle" data-ad-slot="1">ad</ins><a href="https://{SITE}/next">next</a>
<form><input id="text"><input id="password" type="password"></form></body>"""
FORBIDDEN_CODE = {
    'synced storage': r'storage\.sync',
    'cookies or history': r'chrome\.(?:cookies|history|identity|webRequest)\b',
    'code from strings': r'\beval\(|new Function\(',
    'hidden sending': r'sendBeacon\(|new WebSocket\(|new EventSource\(',
}
FORBIDDEN_PERMISSIONS = {'cookies', 'history', 'identity', 'webRequest', 'tabs', 'bookmarks', 'downloads', 'clipboardRead', 'geolocation'}


def check_code():
    problems = []
    # The numbered files in scriptlets/ hold only data; run.js wraps functions of the page and sends nothing.
    files = [*ROOT.glob('*.js'), *(ROOT / 'ui').glob('*.js')]
    for file in files:
        text = file.read_text('utf-8')
        problems += [f'{file.name}: {what}' for what, pattern in FORBIDDEN_CODE.items() if re.search(pattern, text)]
    for page in (ROOT / 'ui').glob('*.html'):
        if re.search(r'<script[^>]+src="(?:https?:)?//', page.read_text('utf-8')):
            problems.append(f'{page.name}: remote script')
    manifest = json.loads((ROOT / 'manifest.json').read_text('utf-8'))
    problems += [f'permission: {p}' for p in FORBIDDEN_PERMISSIONS & set(manifest['permissions'])]
    return len(files), problems


def main():
    files, problems = check_code()
    requests = []
    with sync_playwright() as p, tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        context = p.chromium.launch_persistent_context(
            profile, channel='chromium', headless=True,
            args=['--accept-lang=en-US', f'--disable-extensions-except={ROOT}', f'--load-extension={ROOT}'])
        context.on('request', lambda r: requests.append(r) if r.service_worker else None)
        worker = context.service_workers[0] if context.service_workers else context.wait_for_event('serviceworker')
        for _ in range(100):  # the built-in lists are still being set up right after the installation
            if worker.evaluate("chrome.storage.local.get(['applied', 'scripts']).then((s) => !!s.applied && !!s.scripts)"):
                break
            context.pages[0].wait_for_timeout(200)
        page = context.new_page()
        page.route('**/*', lambda r: r.fulfill(body=PAGE, content_type='text/html'))
        for path in ('', 'account?id=4711', 'next'):
            page.goto(f'https://{SITE}/{path}')
            page.fill('#text', SECRET)
            page.fill('#password', SECRET)
            page.wait_for_timeout(1000)
        hidden = page.evaluate("getComputedStyle(document.querySelector('ins')).display === 'none'")
        worker.evaluate('updateOnce().then(() => queue)')  # a complete update of the lists
        page.wait_for_timeout(1500)  # statistics are written with a delay
        stored = worker.evaluate('chrome.storage.local.get(null).then((all) => JSON.stringify(all))')
        seen = [(r.method, r.url, r.post_data, {k.lower() for k in r.headers}) for r in requests]
        context.close()

    outside = [r for r in seen if r[1].startswith(('http:', 'https:', 'ws:', 'wss:'))]
    hosts = sorted({urlsplit(url).hostname for _, url, _, _ in outside})
    if not outside:
        problems.append('no requests were recorded, so the check proves nothing')
    if not hidden:
        problems.append('the ad was not hidden, so the extension was not working during the check')
    for method, url, body, headers in outside:
        if urlsplit(url).hostname not in LIST_HOSTS:
            problems.append(f'unexpected host: {url}')
        if method != 'GET' or body or urlsplit(url).query or 'cookie' in headers:
            problems.append(f'not a plain download: {method} {url}')
    problems += [f'saved on the device: {word}' for word in (SITE, SECRET) if word in stored]

    downloads = sorted({url for _, url, _, _ in outside})
    leaked = SITE in stored or SECRET in stored
    mark = lambda bad: '❌' if bad else '✅'
    foreign = set(hosts) - LIST_HOSTS
    title = f"{len(problems)} problem{'s' if len(problems) > 1 else ''} found" if problems else 'Nothing about you leaves the browser'
    per_host = {h: sum(urlsplit(url).hostname == h for _, url, _, _ in outside) for h in hosts}
    publish(header('report-privacy', title, not problems) + f"""{badge('requests', f'{len(outside)} recorded')} {badge('unknown hosts', len(foreign), RED if foreign else GREEN)} {badge('problems', len(problems), RED if problems else GREEN)}

| | Check | Result |
|:---:|---|---|
| {mark(foreign)} | 📡 Requests go only to the hosts of the filter lists | {', '.join(f'`{h}`' for h in hosts)} |
| {mark(leaked)} | 💾 Visited address and typed text are not saved | {'found' if leaked else 'not found'} in {len(stored):,} characters |
| {mark(check_code()[1])} | 📜 No hidden sending, remote code or synced storage | {files} code files searched |
| {mark(not hidden)} | 🛡️ The extension was working during the check | {'the ad was hidden' if hidden else 'the ad was visible'} |

{pie('Downloads by host', per_host, (DARK, GREEN, GREY, '14a392', '98aaa6')) if per_host else ''}### 🔎 Problems
{''.join(f'- {x}' + chr(10) for x in problems) or 'None.' + chr(10)}
{details(f'All {len(downloads)} downloaded addresses', ''.join(f'- {u}' + chr(10) for u in downloads))}""")
    sys.exit(1 if problems else 0)


if __name__ == '__main__':
    main()
