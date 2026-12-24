<div align="center">

<img src="docs/banner.png" alt="AdShield: a fast, private ad blocker for Chromium browsers" width="100%">

<br><br>

[![Release](https://img.shields.io/github/v/release/vensemble/adshield?style=for-the-badge&label=release&color=0f766e)](https://github.com/vensemble/adshield/releases/latest)
[![Blocking test](https://img.shields.io/github/actions/workflow/status/vensemble/adshield/adblock-test.yml?branch=main&style=for-the-badge&label=blocking%20test)](https://github.com/vensemble/adshield/actions/workflows/adblock-test.yml)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-0f766e?style=for-the-badge)
![Chromium 121+](https://img.shields.io/badge/Chromium-121%2B-0f766e?style=for-the-badge&logo=googlechrome&logoColor=white)
[![License](https://img.shields.io/badge/license-GPL--3.0-2dbfae?style=for-the-badge)](LICENSE)

### Pages without ads, trackers and cookie pop-ups. No account, no telemetry.

**[🚀 Install](#-install)** · **[✨ Features](#-features)** · **[📊 Benchmarks](#-benchmarks)** · **[⚙️ How it works](#️-how-it-works)** · **[❓ FAQ](#-faq)**

</div>

---

## 👀 See the difference

<img src="docs/before-after.png" alt="The same page without and with AdShield" width="100%">

<sub>A demo page made for this comparison. Ads and the cookie banner are hidden by the regular filter lists.</sub>

## ✨ Features

| | |
|---|---|
| 🚫 **Ads** | Blocks banners, ad scripts and video ads, including pre-roll ads on YouTube |
| 🕵️ **Trackers** | Stops analytics, tracking pixels and telemetry |
| 🍪 **Cookie banners** | Hides "Accept all cookies" windows |
| 💬 **Annoyances** | Hides newsletter pop-ups, chat bubbles, app banners and social buttons |
| 🛑 **Scam sites** | Blocks known scam and malware domains |
| 🎯 **Element picker** | Hide anything on a page with two clicks |
| 🔗 **Clean links** | Removes `utm_source`, `fbclid`, `gclid` and about 40 more tracking tags from addresses, and sends the [Global Privacy Control](https://globalprivacycontrol.org/) signal |
| 🧩 **Anti-adblock walls** | Includes fixes for more than 5,000 sites that detect ad blockers or insert ads with scripts, and removes unknown "turn off your ad blocker" windows |
| 🪟 **Pop-up chains** | One click opens one tab: extra tabs, pop-unders and tab swaps are undone |
| 🔀 **Redirect chains** | Closes tabs that jump from site to site on their own, and returns you from forced redirects to ad domains |
| 👻 **Invisible traps** | Removes transparent links that cover a page and catch the first click |
| 💪 **Strict mode** | Also blocks social widgets, marketing tools and crypto miners |
| 📱 **No Shorts** | Optional switch that removes Shorts from YouTube |
| ⏸️ **Pause** | Turns protection off for 30 minutes and back on by itself |
| 🌍 **Regional lists** | One-click lists for German, French, Spanish, Italian, Portuguese, Polish, Dutch, Chinese, Japanese and Turkish sites |
| 📝 **Your own filters** | Adblock syntax, `hosts` lines and any list by URL. Lines that will not work are pointed out |
| 📊 **Statistics** | See what was blocked today and over the last 14 days |
| 💾 **Backup** | Export and import all settings as one file |
| 🔄 **Weekly updates** | Lists refresh on their own, and one offline server never holds back the others |

### 🛡️ Protection from aggressive sites

<img src="docs/guard.png" alt="How AdShield handles pop-up chains, redirect chains, invisible links and anti-adblock walls" width="100%">

AdShield knows which link you really clicked. Everything a page opens beside it is treated as an ad, while sign-in windows, payments, <kbd>Ctrl</kbd>+click and middle click keep working.

### 🎯 Block anything with the element picker

<img src="docs/picker-demo.png" alt="Animation: picking a newsletter box and hiding it" width="100%">

Press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>, or right-click and choose **Block element**. Click what bothers you, adjust the selection with *Wider* and *Narrower*, and press **Hide it**. It stays hidden on every visit.

### 🎛️ A menu that feels alive

<table>
<tr>
<td width="38%"><img src="docs/menu-demo.png" alt="Animation: turning protection off and on in the menu" width="100%"></td>
<td width="62%">

**One tap for everything.** The shield turns protection on and off, and six tiles switch ads, trackers, cookie banners, annoyances, clean links and strict mode.

**Instant answers.** Every tap shows its result at once while rules are applied in the background.

**Light on resources.** Animations live only in the menu, the dashboard and the element picker, never on the pages you visit. They switch off when your system asks for reduced motion.

**Nine languages.** Tap the flag to choose English, Deutsch, Español, Français, Italiano, Polski, Português, Türkçe or Українська.

</td>
</tr>
</table>

<img src="docs/menu.png" alt="AdShield menu in light and dark themes and the language list" width="100%">

### 📊 A calm dashboard

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/dashboard-dark.png">
  <img src="docs/dashboard-light.png" alt="AdShield dashboard with statistics" width="100%">
</picture>

<table>
<tr>
<td width="50%"><img src="docs/protection.png" alt="Protection page"><br><div align="center"><b>Protection</b></div></td>
<td width="50%"><img src="docs/my-filters.png" alt="Filter lists page with personal filters"><br><div align="center"><b>Lists and your own filters</b></div></td>
</tr>
</table>

<sub>Numbers in the screenshots are sample data.</sub>

## 🚀 Install

1. 📥 Download the `adshield` zip from the [latest release](https://github.com/vensemble/adshield/releases/latest) and unpack it into a permanent folder.
2. 🧭 Open `chrome://extensions` in your browser.
3. 🛠️ Turn on **Developer mode** in the top right corner.
4. 📂 Click **Load unpacked** and choose the unpacked folder.
5. 🎉 Done! Pin AdShield to the toolbar.

> [!IMPORTANT]
> Keep the folder where it is: the browser loads the extension from it.

**Updating:** replace the files in this folder with the new ones and press **Reload** on the AdShield card at `chrome://extensions`. Your settings stay.

Tested in Chromium 159. It should work in other Chromium browsers, version 121 or newer.

### ⌨️ Keyboard shortcuts

| Shortcut | Action |
|---|---|
| <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> | Open the menu |
| <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> | Turn AdShield on or off for the current site |
| <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> | Start the element picker |

Change them at `chrome://extensions/shortcuts`.

## 📊 Benchmarks

| Check | Result |
|---|---|
| 🎯 [mobileproxy.space ad block test](https://mobileproxy.space/adblock-test.html) | **100%** |
| 🐢 [adblock.turtlecute.org](https://adblock.turtlecute.org/) | **98%** (128 of 130) |
| 🧪 [tryblock.org](https://tryblock.org/adblock-test) | **12 of 12** on all three levels ¹ |
| 🪟 Pop-ups, redirects and walls | **21 of 21** own scenarios, including sign-in windows that must stay open |
| ⚡ Time to hide an ad | **about 12 ms**, and about 9 ms on the next pages of the same site |
| ⏱️ Added page load time | **about 20 ms** on a test page with 6,000 elements and 8 frames |

<sub>Measured in December 2026 with Chromium 159 on Windows 11, median values. Hiding time is counted from the moment the page starts running, with a server that answers in 100 ms. The two items missed on turtlecute.org are `ads.js` and `pagead.js`, files of the test site itself. Blocking every file with such names triggers "disable your ad blocker" walls on ordinary sites, so AdShield leaves them alone.</sub>

<sub>¹ tryblock.org shows drawings of ads and checks whether they are hidden. It does not open real pop-ups or redirects: its pop-up item reports success after any click, and its redirect drawing is hidden by a filter written for that page. The real protection is checked by our own scenarios with real tabs.</sub>

### 🤖 Check it yourself

A GitHub robot opens [adblock.turtlecute.org](https://adblock.turtlecute.org/) in a real Chromium **without** and **with** AdShield, every week and after every code change. Open the [Actions tab](https://github.com/vensemble/adshield/actions/workflows/adblock-test.yml) to see the latest report. To run it yourself, fork the repository and choose **Actions → Blocking test → Run workflow**.

## ⚙️ How it works

```mermaid
flowchart LR
    A[📋 Filter lists] -->|weekly| C[🔄 Converter]
    B[📝 Your filters] --> C
    C --> D[🚫 Network rules]
    C --> E[🎨 Hiding rules]
    D --> F[The browser cancels<br>ad requests]
    E --> G[Empty ad boxes<br>disappear]
    F --> H[✅ Clean page]
    G --> H
```

- **The browser does the blocking.** Rules are handed to Chromium through `declarativeNetRequest`, so no extension code runs for each request.
- **Quiet stand-ins.** Some ad scripts are answered with an empty file instead of an error, so fewer sites notice the blocker.
- **Fixes for single sites.** Scripts that detect ad blockers are stopped inside the page, only on sites that need it. All code ships with the extension: lists bring data, never code.
- **Only what the page needs.** AdShield looks at the classes, ids and links on a page and inserts just the matching hiding rules out of tens of thousands.
- **A head start.** Rules for a site are loaded while its server is still answering, and what was hidden there before is hidden at once on the next page.

<details>
<summary>📁 <b>Project structure</b></summary>
<br>

| Path | Purpose |
|---|---|
| `manifest.json` | Extension manifest |
| `background.js` | Settings, rules, list updates, statistics |
| `lists.js` | Downloads filter lists and converts them to Manifest V3 rules |
| `content.js` | Finds what is on the page and asks for matching hiding rules |
| `guard.js` | Protection from pop-up chains, tab swaps and redirect chains |
| `procedural.js` | Filters that need more than CSS, such as `:has-text()` |
| `scriptlets/` | Fixes for single sites, made from uBlock Origin filters: rules in numbered files, code in `run.js` |
| `filters/adshield.txt` | Our own small filter list |
| `youtube.js` | Removes ads from the YouTube player |
| `shorts.css` | Hides YouTube Shorts when the switch is on |
| `ui/` | Menu, dashboard, element picker and translations |
| `noop/` | Empty stand-ins for ad scripts |
| `data/` | Compressed built-in copy of the lists, used until fresh ones are downloaded |
| `rules/` | Rules of Strict mode and Clean links, and the switch that turns protection off |
| `tests/` | Automated blocking test |

</details>

## 🔒 Privacy

AdShield has no servers, no analytics and no account. It connects to the internet only to download filter lists. Settings and statistics never leave your device. Details are in [PRIVACY.md](PRIVACY.md).

## ❓ FAQ

<details>
<summary>🔧 <b>A site looks broken. What should I do?</b></summary>
<br>
Open the menu and turn off the switch next to the site address, then reload the page. If that helps, please press <b>Report this site</b> in the menu.
</details>

<details>
<summary>👤 <b>Facebook login or embedded posts do not work</b></summary>
<br>
Turn off <b>Strict mode</b>: it blocks social widgets.
</details>

<details>
<summary>💬 <b>A chat or subscription form is missing</b></summary>
<br>
Turn off <b>Annoyances</b> in the menu and reload the page.
</details>

<details>
<summary>🪟 <b>A site cannot open several tabs at once</b></summary>
<br>
AdShield allows one new tab per click. If you trust the site, turn AdShield off for it in the menu.
</details>

<details>
<summary>📺 <b>Does it block absolutely every ad?</b></summary>
<br>
No blocker can. Ads that are part of the video itself, such as Twitch ads or sponsored segments, may remain, and so may some sponsored posts on social networks. YouTube also changes its player regularly.
</details>

<details>
<summary>🔑 <b>Why does it need access to all sites?</b></summary>
<br>
To hide ads on any page you open. The code is open, and AdShield does not send page contents anywhere.
</details>

## 🤝 Contributing

Bug reports, translations and pull requests are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## 🙏 Credits

AdShield stands on the work of filter list authors. The lists are converted to the `declarativeNetRequest` format:

| List | License |
|---|---|
| [EasyList, EasyPrivacy](https://easylist.to) | [GPL-3.0 / CC BY-SA 3.0](https://easylist.to/pages/licence.html) |
| [uBlock Origin filters](https://github.com/uBlockOrigin/uAssets) | [GPL-3.0](https://github.com/uBlockOrigin/uAssets/blob/master/LICENSE) |
| [Fanboy Cookie List, Fanboy Annoyances](https://easylist.to) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [HaGeZi Multi Pro++ mini, Pop-Up Ads](https://github.com/hagezi/dns-blocklists) | [GPL-3.0](https://github.com/hagezi/dns-blocklists/blob/main/LICENSE) |

## 📄 License

Copyright (C) 2026 vensemble and AdShield contributors. The code is open under [GPL-3.0](LICENSE) with the additional terms in [NOTICE.md](NOTICE.md).

Publishing a modified version? Keep the notices, link to this project, share your complete source code under the same license, and use your own name and icon: see [TRADEMARKS.md](TRADEMARKS.md).

<div align="center">
<br>

⭐ **If AdShield makes your web calmer, give it a star!** ⭐

</div>
