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

ROOT = Path(__file__).resolve().parent.parent
LIST_HOSTS = {'easylist.to', 'secure.fanboy.co.nz', 'raw.githubusercontent.com'}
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
            args=[f'--disable-extensions-except={ROOT}', f'--load-extension={ROOT}'])
        context.on('request', lambda r: requests.append(r) if r.service_worker else None)
        worker = context.service_workers[0] if context.service_workers else context.wait_for_event('serviceworker')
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
    report = f"""# {'❌' if problems else '✅'} Privacy audit

| Check | Result |
|---|---|
| 🌐 Requests made by the extension | {len(outside)}, all recorded |
| 📥 Hosts contacted | {', '.join(f'`{h}`' for h in hosts)} |
| 💾 Visited address or typed text in the saved data | {'found' if SITE in stored or SECRET in stored else 'not found'} ({len(stored):,} characters searched) |
| 📜 Code files searched for hidden sending, remote code and synced storage | {files} |

### Everything that was downloaded
{''.join(f'- {u}' + chr(10) for u in downloads)}
### Problems
{''.join(f'- {x}' + chr(10) for x in problems) or 'None.' + chr(10)}"""
    print(report)
    if summary := os.environ.get('GITHUB_STEP_SUMMARY'):
        with open(summary, 'a', encoding='utf-8') as f:
            f.write(report)
    sys.exit(1 if problems else 0)


if __name__ == '__main__':
    main()
