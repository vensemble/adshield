<div align="center">

<img src="docs/banner.png" alt="AdShield: a fast, private ad blocker for Chromium browsers" width="100%">

<br><br>

[![Release](https://img.shields.io/github/v/release/vensemble/adshield?style=for-the-badge&label=release&color=0f766e)](https://github.com/vensemble/adshield/releases/latest)
[![Blocking test](https://img.shields.io/github/actions/workflow/status/vensemble/adshield/adblock-test.yml?branch=main&style=for-the-badge&label=blocking%20test)](https://github.com/vensemble/adshield/actions/workflows/adblock-test.yml)
[![Privacy audit](https://img.shields.io/github/actions/workflow/status/vensemble/adshield/privacy-audit.yml?branch=main&style=for-the-badge&label=privacy%20audit)](https://github.com/vensemble/adshield/actions/workflows/privacy-audit.yml)
<br>
![Chrome Web Store: coming soon](https://img.shields.io/badge/Chrome%20Web%20Store-coming%20soon-2dbfae?style=for-the-badge&logo=googlechrome&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-0f766e?style=for-the-badge)
[![License](https://img.shields.io/badge/license-GPL--3.0-2dbfae?style=for-the-badge)](LICENSE)

### Pages without ads, trackers and cookie pop-ups. No account, no telemetry.

**[🚀 Install](#-install)** · **[✨ Features](#-features)** · **[⚙️ How it works](#️-how-it-works)** · **[🔒 Privacy](#-private-and-you-can-check-it)** · **[📖 Open sources](#-built-on-open-sources)** · **[📊 Benchmarks](#-benchmarks)** · **[❓ FAQ](#-faq)**

</div>

---

## 👀 See it in action

<img src="docs/demo.webp" alt="Animation: a page full of ads, one click on the AdShield menu, and the same page without ads" width="100%">

<sub>Assembled from real captures of AdShield 3.2.0. The page was made for this demo, and its ads are hidden by the regular filter lists.</sub>

<img src="docs/coming-soon.png" alt="Coming soon: AdShield in the Chrome Web Store, with one-click install and automatic updates" width="100%">

> [!TIP]
> No need to wait: you can [install AdShield from GitHub](#-install) today in about a minute.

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


## 🛡️ Protection from aggressive sites

<img src="docs/guard.webp" alt="Animation: AdShield closes extra ad tabs, stops a redirect chain, removes an invisible link and an anti-adblock wall" width="100%">

AdShield knows which link you really clicked. Everything a page opens beside it is treated as an ad, while sign-in windows, payments, <kbd>Ctrl</kbd>+click and middle click keep working.

## 🎯 Hide anything with two clicks

<img src="docs/picker-demo.png" alt="Animation: picking a newsletter box and hiding it" width="100%">

Press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>, or right-click and choose **Block element**. Click what bothers you, adjust the selection with *Wider* and *Narrower*, and press **Hide it**. It stays hidden on every visit.

## 🎛️ A menu that feels alive

<table>
<tr>
<td width="38%"><img src="docs/menu-demo.png" alt="Animation: turning protection off and on in the menu" width="100%"></td>
<td width="62%">

**One tap for everything.** The shield turns protection on and off, and six tiles switch ads, trackers, cookie banners, annoyances, clean links and strict mode.

**Instant answers.** Every tap shows its result at once. Turning protection on or off takes about 4 ms.

**Light on resources.** Animations live only in the menu, the dashboard and the element picker, never on the pages you visit. They switch off when your system asks for reduced motion.

**Nine languages.** Tap the flag to choose English, Deutsch, Español, Français, Italiano, Polski, Português, Türkçe or Українська.

</td>
</tr>
</table>

<img src="docs/menu.png" alt="AdShield menu in light and dark themes and the language list" width="100%">

## 📊 A calm dashboard

<img src="docs/dashboard-tour.webp" alt="Animation: a tour of the dashboard with statistics, switches, filter lists and the light theme" width="100%">

<details>
<summary>🖼️ <b>Full-size screenshots</b></summary>
<br>

| Dark | Light |
|:---:|:---:|
| <img src="docs/dashboard-dark.png" alt="Dashboard, dark theme"> | <img src="docs/dashboard-light.png" alt="Dashboard, light theme"> |
| **Protection** | **Lists and your own filters** |
| <img src="docs/protection.png" alt="Protection page"> | <img src="docs/my-filters.png" alt="Filter lists page with personal filters"> |

**The same page without and with AdShield**

<img src="docs/before-after.png" alt="The same page without and with AdShield" width="100%">

</details>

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

Works in Chromium browsers, version 121 or newer. Tested in Chromium 161.

### ⌨️ Keyboard shortcuts

| Shortcut | Action |
|---|---|
| <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> | Open the menu |
| <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> | Turn AdShield on or off for the current site |
| <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> | Start the element picker |

The browser may leave a shortcut empty if it is already taken. Set or change them at `chrome://extensions/shortcuts`.

## ⚙️ How it works

<img src="docs/how-it-works.webp" alt="Animation: requests of a website reach the shield, ads and trackers are stopped, articles and photos pass" width="100%">

### What happens when you open a page

```mermaid
sequenceDiagram
    autonumber
    actor You
    participant B as 🌐 Browser
    participant A as 🛡️ AdShield
    participant S as 📰 Website
    You->>B: Open a page
    par At the same time
        B->>S: Ask for the page
    and
        B->>A: Navigation has started
        A->>A: Load the rules for this site from the disk
    end
    S-->>B: Page with ads and trackers
    B->>B: Cancel ad requests by the rules
    A->>B: Hide the empty ad boxes
    B-->>You: ✅ Clean page
```

### How filter lists become protection

```mermaid
flowchart LR
    A[📋 Open filter lists] -->|weekly download| C[🔄 Converter<br>on your device]
    B[📝 Your filters] --> C
    C --> D[🚫 Network rules]
    C --> E[🎨 Hiding rules]
    D --> F[The browser cancels<br>ad requests]
    E --> G[Empty ad boxes<br>disappear]
    F --> H[✅ Clean page]
    G --> H
    classDef source fill:#d6f1ec,stroke:#0f766e,color:#10201e
    classDef work fill:#0f766e,stroke:#0b4f49,color:#ffffff
    classDef result fill:#2dbfae,stroke:#0f766e,color:#06211d
    class A,B source
    class C,D,E,F,G work
    class H result
```

### How a new tab is judged

```mermaid
flowchart LR
    T([🪟 New tab]) --> Q1(Known ad<br>address?)
    Q1 -->|no| Q2(Your link or<br>the same site?)
    Q2 -->|no| Q3(Extra tab from<br>the same click?)
    Q3 -->|no| Q4(3 sites in a row<br>without a click?)
    Q4 -->|"no, or sign-in"| K([✅ Stays open])
    Q2 -->|yes| K
    Q1 -->|yes| X([🚫 Closed])
    Q3 -->|yes| X
    Q4 -->|yes| X
    classDef ask fill:#d6f1ec,stroke:#0f766e,color:#10201e
    classDef good fill:#2dbfae,stroke:#0f766e,color:#06211d
    classDef bad fill:#c0392b,stroke:#7d2018,color:#ffffff
    class T,Q1,Q2,Q3,Q4 ask
    class K good
    class X bad
```

<sub>Simplified: the exact conditions are in [`guard.js`](guard.js).</sub>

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
| `youtube.js` | Keeps ads out of the YouTube player |
| `youtube.css` | Hides ads between the videos on YouTube |
| `shorts.css` | Hides YouTube Shorts when the switch is on |
| `ui/` | Menu, dashboard, element picker and translations |
| `noop/` | Empty stand-ins for ad scripts |
| `data/` | Compressed built-in copy of the lists, used until fresh ones are downloaded |
| `rules/` | Rules of Strict mode and Clean links, and the switch that turns protection off |
| `tests/` | Automated blocking test and privacy audit |

</details>

## 🔒 Private, and you can check it

<img src="docs/privacy.png" alt="What stays on your device, which hosts are contacted and what does not exist: accounts, analytics, servers, saved history" width="100%">

AdShield does not collect your data and does not send it to anyone. You do not have to take our word for it:

| Promise | How to check it |
|---|---|
| 📡 **Nothing is sent about you** | The [privacy audit](https://github.com/vensemble/adshield/actions/workflows/privacy-audit.yml) records every request of the extension in a real Chromium. In our run there were 15, all of them plain downloads of the public lists below |
| 💾 **Visited pages are not saved** | The same audit opens pages, types into a form, then searches everything AdShield saved: neither the address nor the text is there |
| 📜 **No code from the internet** | Everything that runs is in this repository. Manifest V3 does not allow remote code either |
| 🔑 **No extra permissions** | No permission for cookies or saved browsing history is requested in [`manifest.json`](manifest.json). Access to sites is needed to hide ads on them, and every permission is explained in [PRIVACY.md](PRIVACY.md#permissions) |
| 👓 **Nothing is hidden** | The code is readable, not minified, and has no build step: what you see here is what runs |

<details>
<summary>🔬 <b>Run the audit yourself</b></summary>
<br>

```sh
pip install playwright
playwright install chromium
python tests/privacy_audit.py
```

Or watch it live: open `chrome://extensions`, turn on Developer mode, click **service worker** on the AdShield card and choose the **Network** tab.

</details>

<details>
<summary>📌 <b>The small print, in plain words</b></summary>
<br>

- Your settings, filters, excluded sites and daily counters are saved, but only on your device.
- The servers that host the filter lists see your IP address, as with any download.
- **Report this site** opens a GitHub form with the site name, only when you press it.
- To hide ads faster, sites opened recently are remembered in memory until the browser closes. Private windows are left out.

More in [PRIVACY.md](PRIVACY.md).

</details>

## 📖 Built on open sources

AdShield has no secret lists. It stands on the work of open communities, and every source is public:

```mermaid
flowchart LR
    subgraph L[Public lists]
        E1[EasyList]
        U[uBlock Origin filters]
        H2[HaGeZi Pop-Up Ads]
        E2[EasyPrivacy]
        H1[HaGeZi Multi Pro++ mini]
        F1[Fanboy Cookie List]
        F2[Fanboy Annoyances]
    end
    E1 --> A[🚫 Ads]
    U --> A
    H2 --> A
    E2 --> P[🕵️ Trackers]
    H1 --> P
    U --> P
    F1 --> C[🍪 Cookie banners]
    F2 --> N[💬 Annoyances]
    classDef list fill:#d6f1ec,stroke:#0f766e,color:#10201e
    classDef group fill:#0f766e,stroke:#0b4f49,color:#ffffff
    class E1,U,H2,E2,H1,F1,F2 list
    class A,P,C,N group
    style L fill:none,stroke:#2dbfae
```

| Source | Used for | License |
|---|---|---|
| [EasyList, EasyPrivacy](https://easylist.to) | Ads and trackers | [GPL-3.0 / CC BY-SA 3.0](https://easylist.to/pages/licence.html) |
| [uBlock Origin filters](https://github.com/uBlockOrigin/uAssets) | Ads, trackers, scam sites and fixes for single sites | [GPL-3.0](https://github.com/uBlockOrigin/uAssets/blob/master/LICENSE) |
| [Fanboy Cookie List, Fanboy Annoyances](https://easylist.to) | Cookie banners and annoyances | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [HaGeZi Multi Pro++ mini, Pop-Up Ads](https://github.com/hagezi/dns-blocklists) | Trackers and pop-up tabs | [GPL-3.0](https://github.com/hagezi/dns-blocklists/blob/main/LICENSE) |
| [AdShield list](filters/adshield.txt) | Our own small additions | GPL-3.0 |

**See for yourself:** the addresses of all lists are in [`lists.js`](https://github.com/vensemble/adshield/blob/v3.2.0/lists.js#L6-L20), and the files made from uBlock Origin filters say so in their [first line](scriptlets/0.js).

**No third-party libraries.** The extension is plain JavaScript on top of the browser's own functions, so no outside package can bring in unwanted code. [Playwright](https://playwright.dev) is used only for the tests.

## 📊 Benchmarks

| Check | Result |
|---|---|
| 🎯 [mobileproxy.space ad block test](https://mobileproxy.space/adblock-test.html) | **100%** |
| 🐢 [adblock.turtlecute.org](https://adblock.turtlecute.org/) | **98%** (128 of 130) |
| 🧪 [tryblock.org](https://tryblock.org/adblock-test) | **12 of 12** on all three levels ¹ |
| 🪟 Pop-ups, redirects and walls | **21 of 21** own scenarios, including sign-in windows that must stay open |
| ⚡ Time to hide an ad | **about 12 ms**, and about 9 ms on the next pages of the same site |
| ⏱️ Added page load time | **about 20 ms** on a test page with 6,000 elements and 8 frames |
| 🔘 Turning protection on or off | **about 4 ms** ² |

<sub>Measured in December 2026 with Chromium 159 on Windows 11, median values. Hiding time is counted from the moment the page starts running, with a server that answers in 100 ms. The two items missed on turtlecute.org are `ads.js` and `pagead.js`, files of the test site itself. Blocking every file with such names triggers "disable your ad blocker" walls on ordinary sites, so AdShield leaves them alone.</sub>

<sub>¹ tryblock.org shows drawings of ads and checks whether they are hidden. It does not open real pop-ups or redirects: its pop-up item reports success after any click, and its redirect drawing is hidden by a filter written for that page. The real protection is checked by our own scenarios with real tabs.</sub>

<sub>² Version 3.2.0, Chromium 161.</sub>

### 🤖 Check it yourself

A GitHub robot opens [adblock.turtlecute.org](https://adblock.turtlecute.org/) in a real Chromium **without** and **with** AdShield, every week and after every code change. Open the [Actions tab](https://github.com/vensemble/adshield/actions/workflows/adblock-test.yml) to see the latest report. To run it yourself, fork the repository and choose **Actions → Blocking test → Run workflow**.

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

Thank you to the authors of EasyList, uBlock Origin, Fanboy and HaGeZi lists. Their work, with licenses, is listed in [Built on open sources](#-built-on-open-sources).

## 📄 License

Copyright (C) 2026 vensemble and AdShield contributors. The code is open under [GPL-3.0](LICENSE) with the additional terms in [NOTICE.md](NOTICE.md).

Publishing a modified version? Keep the notices, link to this project, share your complete source code under the same license, and use your own name and icon: see [TRADEMARKS.md](TRADEMARKS.md).

<div align="center">
<br>

⭐ **If AdShield makes your web calmer, give it a star!** ⭐

</div>
