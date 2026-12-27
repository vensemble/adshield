# Contributing

Thank you for helping! There is no build step: load the repository folder at `chrome://extensions` with **Load unpacked** and reload the extension after each change.

## Reporting a problem

Use the [issue forms](https://github.com/vensemble/adshield/issues/new/choose). For a missed ad or a broken site, include the page address and tell us whether the problem goes away with AdShield turned off.

If an ad is missed by EasyList itself, reporting it [to EasyList](https://github.com/easylist/easylist) helps users of every blocker.

## Code

- Plain JavaScript, no dependencies.
- Contributions are accepted under the license of the project: GPL-3.0 with the terms in [NOTICE.md](NOTICE.md).
- Page speed comes first. Code in `content.js` runs on every page, so measure before and after a change.
- Run the blocking test and the privacy audit before opening a pull request:

```sh
pip install playwright
playwright install chromium
python tests/adblock_test.py
python tests/privacy_audit.py
python tests/features_test.py
```

## Built-in lists and releases

The files in `data/`, the numbered files in `scriptlets/`, `common.js` and `sites.js` are generated. Do not edit them: `python tools/build_lists.py` downloads the current lists and makes them again. `python tools/package.py` makes the zip files of a release.

## Translations

All interface text is in `ui/i18n.js`. Copy the `en` block, translate the values, add a flag, and keep `$1` where it appears.
