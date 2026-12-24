"""Checks AdShield on adblock.turtlecute.org in a real Chromium.

The page is opened twice, without and with the extension. This shows that ads are
blocked by AdShield itself and not by the network the test runs in.

To run it locally:
    pip install playwright
    playwright install chromium
    python tests/adblock_test.py
"""
import re
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

from report import DARK, GREEN, GREY, RED, badge, details, header, meter, pie, publish

ROOT = Path(__file__).resolve().parent.parent
URL = 'https://adblock.turtlecute.org/'
MIN_SCORE = 90  # the test fails below this percentage

READ = """() => {
  const text = document.querySelector('#adb_test_r')?.innerText ?? '';
  const num = (re) => Number(re.exec(text)?.[1] ?? NaN);
  return {
    total: num(/Total:\\s*(\\d+)/), blocked: num(/(\\d+) blocked/), open: num(/(\\d+) not blocked/),
    failed: [...document.querySelectorAll('#adb_test ._bg-red')].map((e) => e.innerText.trim()).filter(Boolean),
  };
}"""


def wait_for_lists(context):
    """Waits until the extension has downloaded and applied fresh lists."""
    worker = context.service_workers[0] if context.service_workers else context.wait_for_event('serviceworker')
    for _ in range(60):
        if worker.evaluate("chrome.storage.local.get(['lists', 'applied']).then((s) => !!(s.applied && s.lists?.ads?.updated))"):
            return 'fresh, downloaded for this run'
        context.pages[0].wait_for_timeout(1000)
    return 'built-in copy (download failed)'


def measure(playwright, extension, shot):
    args = [f'--disable-extensions-except={ROOT}', f'--load-extension={ROOT}'] if extension else []
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        context = playwright.chromium.launch_persistent_context(
            profile, channel='chromium', headless=True, args=args, viewport={'width': 1280, 'height': 900})
        lists = wait_for_lists(context) if extension else '-'
        page = context.new_page()
        page.goto(URL, wait_until='domcontentloaded')
        result, previous = None, None
        for _ in range(30):  # wait until the counters stop changing
            page.wait_for_timeout(2000)
            result = page.evaluate(READ)
            if result == previous and result['blocked'] + result['open'] == result['total'] > 0:
                break
            previous = result
        else:
            raise SystemExit(f'The test page did not finish: {result}')
        page.screenshot(path=shot)
        context.close()
    return {**result, 'lists': lists, 'score': round(100 * result['blocked'] / result['total'])}


def main():
    out = ROOT / 'test-results'
    out.mkdir(exist_ok=True)
    with sync_playwright() as p:
        without = measure(p, False, out / 'without-adshield.png')
        with_ext = measure(p, True, out / 'with-adshield.png')
    version = re.search(r'"version": "([\d.]+)"', (ROOT / 'manifest.json').read_text('utf-8'))[1]
    ok = with_ext['score'] >= MIN_SCORE
    failed = ''.join(f'- `{f}`\n' for f in with_ext['failed']) or 'Nothing, everything was blocked.\n'
    publish(header('report-blocking', f"{with_ext['score']}% of the test ads are blocked", ok) + f"""{badge('AdShield', version)} {badge('blocked', f"{with_ext['blocked']} of {with_ext['total']}", GREEN if ok else RED)} {badge('lists', with_ext['lists'].split(',')[0].split(' (')[0], GREY)}

| | Blocked | |
|---|---|---|
| 🛡️ **With AdShield** | **{with_ext['blocked']} of {with_ext['total']}** | {meter(with_ext['score'])} |
| 🚪 Without AdShield | {without['blocked']} of {without['total']} | {meter(without['score'])} |

{pie('Test requests with AdShield', {'Blocked': with_ext['blocked'], 'Let through': with_ext['open']}, (DARK, RED))}### 🔎 Not blocked
{failed}
{details('How this was measured', f"""{URL} is opened twice in a real Chromium, without and with the extension. So the difference is made by AdShield and not by the network of the test.

Filter lists: {with_ext['lists']}. The test fails below {MIN_SCORE}%.""")}📸 Screenshots of both runs are below, in the **Artifacts** section.
""")
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
