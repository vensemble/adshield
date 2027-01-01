<div align="center">

<!-- New Year greeting: remove this picture in January -->
<img src="docs/new-year.webp" alt="Animation: snow, lights and fireworks. Happy New Year 2027! AdShield 3.4.0 is the last update of 2026, the next ones come from January 5, 2027" width="100%">

<img src="docs/banner.webp" alt="AdShield: a fast, private ad blocker for Chromium browsers" width="100%">

<a href="https://chromewebstore.google.com/detail/adshield-%E2%80%94-ad-blocker/gmflflagkdipdnkgjphjnffhojcckoal"><img src="docs/web-store.png" alt="Now available: AdShield is in the Chrome Web Store. Install it in one click, updates arrive on their own" width="100%"></a>

<br><br>

[![Release](https://img.shields.io/github/v/release/vensemble/adshield?style=for-the-badge&label=release&color=0f766e)](https://github.com/vensemble/adshield/releases/latest)
[![Blocking test](https://img.shields.io/github/actions/workflow/status/vensemble/adshield/adblock-test.yml?branch=main&style=for-the-badge&label=blocking%20test)](https://github.com/vensemble/adshield/actions/workflows/adblock-test.yml)
[![Privacy audit](https://img.shields.io/github/actions/workflow/status/vensemble/adshield/privacy-audit.yml?branch=main&style=for-the-badge&label=privacy%20audit)](https://github.com/vensemble/adshield/actions/workflows/privacy-audit.yml)
[![Copy check](https://img.shields.io/github/actions/workflow/status/vensemble/adshield/copy-check.yml?branch=main&style=for-the-badge&label=copy%20check)](https://github.com/vensemble/adshield/actions/workflows/copy-check.yml)
<br>
![Price: free forever](https://img.shields.io/badge/price-free%20forever-2dbfae?style=for-the-badge)
[![Chrome Web Store: available](https://img.shields.io/badge/Chrome%20Web%20Store-available-2dbfae?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/adshield-%E2%80%94-ad-blocker/gmflflagkdipdnkgjphjnffhojcckoal)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-0f766e?style=for-the-badge)
[![License](https://img.shields.io/badge/license-GPL--3.0-2dbfae?style=for-the-badge)](LICENSE)

### Pages without ads, trackers and cookie pop-ups. No account, no telemetry.

**[🚀 Install](#-install)** · **[✨ Features](#-features)** · **[⚙️ How it works](#️-how-it-works)** · **[🔒 Privacy](#-private-and-you-can-check-it)** · **[📖 Open sources](#-built-on-open-sources)** · **[📊 Benchmarks](#-benchmarks)** · **[💚 Free forever](#-free-forever)** · **[🍴 Forks](#-forks-are-welcome-repacked-copies-are-not)** · **[🔍 For reviewers](#-for-reviewers-and-moderators)** · **[❓ FAQ](#-faq)**

</div>

---

## 👀 See it in action

<img src="docs/demo.webp" alt="Animation: a page full of ads, one click on the AdShield menu, and the same page without ads" width="100%">

<sub>Assembled from real captures of AdShield 3.2.0. The page was made for this demo, and its ads are hidden by the regular filter lists.</sub>

### 🎮 New in 3.4.0: Twitch without ad breaks (beta)

<img src="docs/twitch.webp" alt="The same live channel on Twitch at the same moment: an ad break without AdShield, the stream with AdShield 3.4.0" width="100%">

Ads inside live streams are replaced with the stream itself, without a reload. Sponsor banners and paid places on Twitch are removed as well.

> [!WARNING]
> **Twitch support is in beta, so errors are possible**: a short pause, lower quality or an ad that slips through. Please test it on the channels you watch. If something goes wrong, write here: **[github.com/vensemble/adshield/issues](https://github.com/vensemble/adshield/issues)**. The name of the channel, the time and what you saw help the most.

The idea of the spare sessions comes from [TwitchAdSolutions](https://github.com/pixeltris/TwitchAdSolutions): see [who made what](#-built-on-open-sources).

## 💚 Free forever

<img src="docs/free-forever.webp" alt="AdShield costs nothing, today and always: no subscription, no premium version, no trial, no paid features. If someone asks you to pay for it, do not send money and report it" width="100%">

**AdShield is absolutely free, and it always will be.** There is no premium version, no subscription, no trial that runs out and no feature behind a payment. Every user gets everything.

If you want to thank the author, the most you will ever find here is a link for a voluntary donation, on Buy Me a Coffee or a similar service. A donation unlocks nothing, because nothing is locked.

> [!CAUTION]
> **Did someone ask you to pay for AdShield?** That offer does not come from this project.
> 1. Do not send money and do not enter your card details.
> 2. Report the page or the extension where you found it, for example with **Report abuse** in the extension store.
> 3. Tell us in an [issue](https://github.com/vensemble/adshield/issues), so that we can warn others.
>
> There are only two official places to get AdShield: the [Chrome Web Store](https://chromewebstore.google.com/detail/adshield-%E2%80%94-ad-blocker/gmflflagkdipdnkgjphjnffhojcckoal) and [this repository](https://github.com/vensemble/adshield/releases/latest).

AdShield will stay free and keep watch over your safety on the web. **Thank you for your support!** 💚

## ✨ Features

| | |
|---|---|
| 🚫 **Ads** | Blocks banners, ad scripts and video ads, closes the empty places they leave, and hides articles and products marked as sponsored |
| ▶️ **YouTube** | No ads before and in videos, in search, Shorts, live streams, embedded videos and YouTube Music. Videos start as fast as without a blocker |
| 🎮 **Twitch** (beta) | Replaces ads inside live streams with the stream itself, without a reload, and removes sponsor banners and paid places |
| 🕵️ **Trackers** | Stops analytics, tracking pixels and telemetry |
| 🍪 **Cookie banners** | Hides "Accept all cookies" windows. On about 5,500 sites it also answers them for you: with "reject" or "only necessary", never with "accept all" |
| 💬 **Annoyances** | Hides newsletter pop-ups, chat bubbles, app banners and social buttons |
| 🛑 **Scam sites** | Blocks known scam and malware domains |
| 🎯 **Element picker** | Hide anything on a page with two clicks |
| 🔗 **Clean links** | Removes `utm_source`, `fbclid`, `gclid` and about 150 more tracking tags from addresses, and sends the [Global Privacy Control](https://globalprivacycontrol.org/) signal |
| 🧩 **Anti-adblock walls** | Includes fixes for more than 23,000 sites that detect ad blockers or insert ads with scripts, and removes unknown "turn off your ad blocker" windows |
| 🪟 **Pop-up chains** | One click opens one tab: extra tabs, pop-unders and tab swaps are undone |
| 🔀 **Redirect chains** | Closes tabs that jump from site to site on their own, and returns you from forced redirects to ad domains |
| 👻 **Invisible traps** | Removes transparent links that cover a page and catch the first click |
| 💪 **Strict mode** | Also blocks social widgets, marketing tools and crypto miners |
| 📱 **No Shorts** | Optional switch that removes Shorts from YouTube |
| 🎮 **No Playables** | Optional switch that removes games from YouTube |
| ⏭️ **Skip sponsors** | Optional button that jumps over advertising by the creator inside a YouTube video, or skips it by itself, every time, and shows the length of the video without it. The times come from the community of [SponsorBlock](https://sponsor.ajay.app), so new and small videos may have none |
| ⏸️ **Pause** | Turns protection off for 30 minutes and back on by itself |
| 🌍 **Regional lists** | Lists for 23 languages. None is on until you choose it, with one click: from German, French and Spanish to Ukrainian, Czech, Nordic, Arabic, Hebrew, Indonesian and Korean |
| 📝 **Your own filters** | Adblock syntax, `hosts` lines and any list by URL. Lines that will not work are pointed out |
| 📊 **Statistics** | See what was blocked today and over the last 14 days |
| 💾 **Backup** | Export and import all settings as one file |
| 🔄 **Daily updates** | Lists refresh on their own every day, and one offline server never holds back the others |


## 🛡️ Protection from aggressive sites

<img src="docs/guard.webp" alt="Animation: AdShield closes extra ad tabs, stops a redirect chain, removes an invisible link and an anti-adblock wall" width="100%">

AdShield knows which link you really clicked. Everything a page opens beside it is treated as an ad, while sign-in windows, payments, <kbd>Ctrl</kbd>+click and middle click keep working.

## 🎯 Hide anything with two clicks

<img src="docs/picker-demo.webp" alt="Animation: picking a newsletter box and hiding it" width="100%">

Press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>, or right-click and choose **Block element**. Click what bothers you, adjust the selection with *Wider* and *Narrower*, and press **Hide it**. It stays hidden on every visit.

## 🎛️ A menu that feels alive

<table>
<tr>
<td width="38%"><img src="docs/menu-demo.webp" alt="Animation: turning protection off and on in the menu" width="100%"></td>
<td width="62%">

**One tap for everything.** The shield turns protection on and off, and six tiles switch ads, trackers, cookie banners, annoyances, clean links and strict mode.

**Instant answers.** Every tap shows its result at once. Turning protection on or off takes about 4 ms.

**Light on resources.** Animations live only in the menu, the dashboard and the element picker, never on the pages you visit. They switch off when your system asks for reduced motion.

**Nine languages.** Tap the flag to choose English, Deutsch, Español, Français, Italiano, Polski, Português, Türkçe or Українська.

</td>
</tr>
</table>

<img src="docs/menu.webp" alt="AdShield menu in light and dark themes and the language list" width="100%">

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

<img src="docs/before-after.webp" alt="The same page without and with AdShield" width="100%">

</details>

<sub>Numbers in the screenshots are sample data.</sub>

## 🚀 Install

### 🛍️ From the Chrome Web Store (recommended)

1. Open **[AdShield in the Chrome Web Store](https://chromewebstore.google.com/detail/adshield-%E2%80%94-ad-blocker/gmflflagkdipdnkgjphjnffhojcckoal)**.
2. Click **Add to Chrome** and confirm.
3. 🎉 Done! Pin AdShield to the toolbar. Updates arrive on their own.

> [!NOTE]
> Google reviews every version before it appears in the store, so the newest release can be on GitHub first.

### 📦 From GitHub

1. 📥 Download the `adshield` zip from the [latest release](https://github.com/vensemble/adshield/releases/latest) and unpack it into a permanent folder.
2. 🧭 Open `chrome://extensions` in your browser.
3. 🛠️ Turn on **Developer mode** in the top right corner.
4. 📂 Click **Load unpacked** and choose the unpacked folder.
5. 🎉 Done! Pin AdShield to the toolbar.

> [!IMPORTANT]
> For the GitHub version, keep the folder where it is: the browser loads the extension from it.

**Updating the GitHub version:** replace the files in this folder with the new ones and press **Reload** on the AdShield card at `chrome://extensions`. Your settings stay.

### 🌐 Supported browsers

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
    A[📋 Open filter lists] -->|daily download| C[🔄 Converter<br>on your device]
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
- **Quiet stand-ins.** On sites where a filter list asks for it, ad scripts are answered with an empty file or a neutral copy that does nothing instead of an error, so fewer sites notice the blocker.
- **Fixes for single sites.** Scripts that detect ad blockers are stopped inside the page, only on sites that need it. All code ships with the extension: lists bring data, never code.
- **Only what the page needs.** AdShield looks at the classes, ids and links on a page and inserts just the matching hiding rules out of tens of thousands.
- **A head start.** The names used by most ad boxes are hidden at once, before the page is searched. Rules for a site are loaded while its server is still answering, and what was hidden there before is hidden at once on the next page.

<details>
<summary>📁 <b>Project structure</b></summary>
<br>

| Path | Purpose |
|---|---|
| `manifest.json` | Extension manifest |
| `background.js` | Settings, rules, list updates, statistics |
| `lists.js` | Downloads filter lists and converts them to Manifest V3 rules |
| `unpack.js` | Reads the compressed built-in lists |
| `content.js` | Finds what is on the page and asks for matching hiding rules |
| `early.js` | Usual names of ad boxes and cookie banners, hidden before the page is searched |
| `guard.js` | Protection from pop-up chains, tab swaps and redirect chains |
| `procedural.js` | Filters that need more than CSS, such as `:has-text()` |
| `scriptlets/` | Fixes for single sites, made from uBlock Origin filters: rules in numbered files and `common.js`, code in `run.js` |
| `filters/adshield.txt` | Our own small filter list |
| `youtube.js` | Keeps ads out of the YouTube player |
| `youtube.css` | Hides ads between the videos on YouTube |
| `twitch.js` | Keeps ads out of live streams on Twitch |
| `twitch.css` | Hides ads around the Twitch player and on its pages |
| `shorts.css` | Hides YouTube Shorts when the switch is on |
| `playables.css` | Hides YouTube Playables (games) when the switch is on |
| `sponsor.js`, `sponsor.css` | The "Skip sponsor" button on YouTube when the switch is on |
| `ui/` | Menu, dashboard, element picker and translations |
| `noop/` | Empty and neutral stand-ins for ad scripts, most of them from uBlock Origin |
| `data/` | Compressed built-in copy of the lists, used until fresh ones are downloaded a few seconds after the installation. The two HaGeZi lists are only downloaded |
| `rules/` | Rules of Strict mode and Clean links, and the switch that turns protection off |
| `tests/` | Automated blocking test, feature test, Twitch test, privacy audit and [copy check](docs/copy-check.md) |
| `tools/` | Scripts that refresh the built-in lists and make the zip files. They are not part of the extension |

</details>

## 🔒 Private, and you can check it

<img src="docs/privacy.webp" alt="What stays on your device, which hosts are contacted and what does not exist: accounts, analytics, servers, saved history" width="100%">

AdShield does not collect your data and does not send it to anyone. You do not have to take our word for it:

| Promise | How to check it |
|---|---|
| 📡 **Nothing is sent about you** | The [privacy audit](https://github.com/vensemble/adshield/actions/workflows/privacy-audit.yml) records every request of the extension in a real Chromium. In our run there were 28, all of them plain downloads of the public lists below |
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
- During an ad on Twitch, the open page asks Twitch for the same channel once more, without your account and cookies.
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
| [uBlock Origin filters](https://github.com/uBlockOrigin/uAssets) | Ads, trackers, scam sites, fixes for single sites and, from the [extension itself](https://github.com/gorhill/uBlock), neutral stand-ins for ad scripts | [GPL-3.0](https://github.com/uBlockOrigin/uAssets/blob/master/LICENSE) |
| [Fanboy Cookie List, Fanboy Annoyances](https://easylist.to) | Cookie banners and annoyances | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [HaGeZi Multi Pro++ mini, Pop-Up Ads](https://gitlab.com/hagezi/mirror) | Trackers and pop-up tabs | [GPL-3.0](https://github.com/hagezi/dns-blocklists/blob/main/LICENSE) |
| [TwitchAdSolutions](https://github.com/pixeltris/TwitchAdSolutions) by pixeltris and contributors, and its active fork by [ryanbr](https://github.com/ryanbr/TwitchAdSolutions) | Twitch: the method of spare sessions, the kinds of players and signed-out requests. The code in [`twitch.js`](twitch.js) is our own | [MIT](https://github.com/pixeltris/TwitchAdSolutions/blob/master/LICENSE), Copyright (c) 2020-present TwitchAdSolutions Contributors |
| [SponsorBlock](https://sponsor.ajay.app) by Ajay Ramachandran and contributors | Times of sponsored parts in YouTube videos, only if you turn the switch on. Nothing of it is part of AdShield | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) |
| [AdShield list](filters/adshield.txt) | Our own small additions | GPL-3.0 |

**See for yourself:** the addresses of all lists are in [`lists.js`](https://github.com/vensemble/adshield/blob/v3.2.0/lists.js#L6-L20), and the files made from uBlock Origin filters say so in their [first line](scriptlets/0.js).

**No third-party libraries.** The extension is plain JavaScript on top of the browser's own functions, so no outside package can bring in unwanted code. [Playwright](https://playwright.dev) is used only for the tests.

## 🔍 For reviewers and moderators

<img src="docs/open-sources.webp" alt="Where every part of AdShield comes from: public filter lists, our own code and functions of the browser" width="100%">

This section is for the people who review extensions and repositories at GitHub, in extension stores and elsewhere. **AdShield is not a repackaged copy of another extension.** It uses the filter lists of open communities in the way their licenses allow, names every author, and publishes its own code under the same kind of license.

| Question | Answer | Where to check |
|---|---|---|
| 📋 **Whose filter lists are these?** | They belong to their authors: EasyList, uBlock Origin, Fanboy and HaGeZi. All of them are published under open licenses that allow this use | [Sources and licenses](#-built-on-open-sources) |
| 🧑‍💻 **Whose code is this?** | The program is written for AdShield and has no third-party libraries. The stand-ins in [`noop/`](noop) are from uBlock Origin and Mozilla, see [NOTICE.md](NOTICE.md) | [`background.js`](background.js), [`lists.js`](lists.js), [`content.js`](content.js) |
| 🧩 **What comes from uBlock Origin?** | Filters, the rules for single sites made from them, and the stand-ins in [`noop/`](noop). The code that runs these rules is in one file and uses the same function names, so that the filters work | [`scriptlets/run.js`](scriptlets/run.js) and the first line of each numbered file |
| 🎮 **What comes from TwitchAdSolutions?** | The method that keeps ads out of Twitch streams. No code was copied and no library was added | [`twitch.js`](twitch.js), [NOTICE.md](NOTICE.md) |
| ⚖️ **Is the license kept?** | Yes. AdShield is under GPL-3.0, its complete source code is public, and the notices are included in every release | [LICENSE](LICENSE), [NOTICE.md](NOTICE.md) |
| 📦 **Is there hidden code?** | No. Nothing is minified or loaded from the internet, and there is no build step: the files in a release are the ones you see here | [Privacy](#-private-and-you-can-check-it) |
| 🔑 **Why these permissions?** | Each one is explained | [PRIVACY.md](PRIVACY.md#permissions) |
| 💰 **How does it earn money?** | It does not. No payments, no ads, no paid exceptions, no sale of data | [Free forever](#-free-forever) |

> [!NOTE]
> Are you the author of a list or a project used here, and is something credited wrongly or missing? Please open an [issue](https://github.com/vensemble/adshield/issues). We will correct it.

## 📊 Benchmarks

| Check | Result |
|---|---|
| 🎯 [mobileproxy.space ad block test](https://mobileproxy.space/adblock-test.html) | **100%** |
| 🐢 [adblock.turtlecute.org](https://adblock.turtlecute.org/) | **98%** (127 of 130) ⁴ |
| 🧪 [tryblock.org](https://tryblock.org/adblock-test) | **12 of 12** on all three levels ¹ |
| 🪟 Pop-ups, redirects and walls | **21 of 21** own scenarios, including sign-in windows that must stay open |
| 🎮 Twitch, two live channels ³ | **0 seconds of ads** in 50 seconds, 13 and 14 without AdShield |
| ⚡ Time to hide an ad | **about 11 ms** on a new site, 34 ms on a very busy page ⁵ |
| ▶️ Next video on YouTube starts after | **about 0.35 s**, 0.78 s in version 3.8.0 ⁶ |
| 🧹 Empty places of ads on 30 sites | **14**, 124 in version 3.8.0 ⁶ |
| 👁️ Usual ad boxes drawn before they are hidden | **14 of 120** first visits, 120 of 120 in version 3.7.0 ⁵ |
| ⏱️ Added page load time | **about 20 ms** on a test page with 6,000 elements and 8 frames |
| 🔘 Turning protection on or off | **about 4 ms** ² |

<sub>Measured in December 2026 with Chromium 159 on Windows 11, median values. Hiding time is counted from the moment the page starts running. Two of the items missed on turtlecute.org are `ads.js` and `pagead.js`, files of the test site itself. Blocking every file with such names triggers "disable your ad blocker" walls on ordinary sites, so AdShield leaves them alone.</sub>

<sub>¹ tryblock.org shows drawings of ads and checks whether they are hidden. It does not open real pop-ups or redirects: its pop-up item reports success after any click, and its redirect drawing is hidden by a filter written for that page. The real protection is checked by our own scenarios with real tabs.</sub>

<sub>² Version 3.2.0, Chromium 161.</sub>

<sub>³ Version 3.4.0, Chromium 161, one run on December 24, 2026, signed out. The player was asked to be of the kind that gets ads most often. Run it yourself: `python tests/twitch_test.py --live`.</sub>

<sub>⁴ Version 3.6.0, Chromium 161. The third item is a bait box: uBlock Origin leaves such boxes visible on purpose, because sites use them to find ad blockers. Version 3.8.0 has the same result.</sub>

<sub>⁵ Version 3.8.0, Chromium 161, December 30, 2026, local test pages with a server that answers in 50 ms. The drawing test has no such delay.</sub>

<sub>⁶ Version 3.9.0, Chromium 161, December 30, 2026, signed out. YouTube: median of 8 videos, opened one after the other on the same page.</sub>

### 🤖 Check it yourself

<img src="docs/report-blocking.webp" alt="Header of the blocking test report" width="100%">

A GitHub robot opens [adblock.turtlecute.org](https://adblock.turtlecute.org/) in a real Chromium **without** and **with** AdShield, every week and after every code change. Open the [Actions tab](https://github.com/vensemble/adshield/actions/workflows/adblock-test.yml) to see the latest report. To run it yourself, fork the repository and choose **Actions → Blocking test → Run workflow**.

## ❓ FAQ

<details>
<summary>💰 <b>Is it really free? Will I have to pay later?</b></summary>
<br>
Yes, it is free, and no, you will not. See <a href="#-free-forever">Free forever</a>.
</details>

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
No blocker can. What people show in their own videos, such as sponsored segments or the logo of a sponsor in a stream, remains, and so may some sponsored posts on social networks. YouTube and Twitch also change their players regularly.
</details>

<details>
<summary>🎮 <b>A Twitch stream is black for a few seconds or less sharp</b></summary>
<br>
Twitch had an ad in every session AdShield tried. It then shows the stream in 360p, or cuts the ad out and waits until it is over. Streams for subscribers only have no spare session, so ads there can only be cut out. Use only one Twitch ad blocker at a time: two of them get in each other's way.
</details>

<details>
<summary>🔑 <b>Why does it need access to all sites?</b></summary>
<br>
To hide ads on any page you open. The code is open, and AdShield does not send page contents anywhere.
</details>

## 🍴 Forks are welcome, repacked copies are not

<img src="docs/forks-welcome.webp" alt="Always welcome: fork, improve, share back. Please do not: download, repack, upload as yours" width="100%">

**I am glad when others change AdShield.** Fix a bug, add a feature, translate it, or build something of your own on top of it. That is what open source is for.

I only ask for one thing: **please do not just download AdShield, pack it again and upload it as your own work.** Such a copy adds nothing new. It stops getting updates, so its users lose protection without knowing it. And nobody can tell whether something harmful was added on the way.

| 💚 Always welcome | 🙏 Please do not |
|---|---|
| Send a pull request, an idea or a translation | Upload the same extension under another author |
| Publish a fork with your own changes, name and icon | Use the name AdShield or its icon for your version |
| Say what you changed and link to this project | Remove the license, the notices or the authors |
| Share the source code of your version | Ask people to pay for something that is free here |

### Why there is a copy check

People trust an ad blocker with every page they open, so it matters where it comes from. A GitHub robot therefore [compares public repositories](https://github.com/vensemble/adshield/actions/workflows/copy-check.yml) with AdShield every day:

```mermaid
flowchart LR
    A[🔎 Find ad blockers<br>and extensions] --> B[🧬 Compare<br>the code]
    B --> Q(90% or more<br>is ours?)
    Q -->|no| K([✅ Nothing happens])
    Q -->|yes| I[📬 Issue for<br>the author]
    I --> H([👤 A person looks at it])
    classDef work fill:#0f766e,stroke:#0b4f49,color:#ffffff
    classDef ask fill:#d6f1ec,stroke:#0f766e,color:#10201e
    classDef good fill:#2dbfae,stroke:#0f766e,color:#06211d
    class A,B,I work
    class Q ask
    class K,H good
```

The robot only points out similar code. It accuses nobody and removes nothing, and an honest fork has nothing to fear. What it compares and what it cannot find is described in [docs/copy-check.md](docs/copy-check.md).

<sub>This is a request and not an extra condition. Your rights and duties are set by the [license](LICENSE), [NOTICE.md](NOTICE.md) and [TRADEMARKS.md](TRADEMARKS.md).</sub>

## 🤝 Contributing

Bug reports, translations and pull requests are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## 🙏 Credits

Thank you to the authors of EasyList, uBlock Origin, Fanboy and HaGeZi lists, and to pixeltris, ryanbr and all contributors of [TwitchAdSolutions](https://github.com/pixeltris/TwitchAdSolutions), who found out how to keep ads out of Twitch. Their work, with licenses, is listed in [Built on open sources](#-built-on-open-sources).

## 📄 License

Copyright (C) 2026 vensemble and AdShield contributors. The code is open under [GPL-3.0](LICENSE) with the additional terms in [NOTICE.md](NOTICE.md).

Publishing a modified version? Keep the notices, link to this project, share your complete source code under the same license, and use your own name and icon: see [TRADEMARKS.md](TRADEMARKS.md).

<div align="center">
<br>

⭐ **If AdShield makes your web calmer, give it a star!** ⭐

</div>
