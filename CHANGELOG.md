# Changelog

## 3.13.0

Sponsored parts of YouTube videos are skipped every time, with "Skip sponsors automatically" turned on.

- **Every time, without a click.** A part was skipped by itself only once: after going back, or when the player returned to its old place while loading, there was only the button. Now it is always skipped. "Undo" still plays it once, in case it is marked wrongly
- **A step back from behind a part goes on in front of it,** as if the part were not there
- **Times without sponsors.** The player on the desktop site shows the length, the current time and the time under the pointer without these parts. The progress bar itself and times in comments and chapters stay as YouTube has them
- If the SponsorBlock database does not answer, it is asked again up to three times

## 3.12.3

Hidden sponsored products no longer leave empty places in shops.

- **No empty cells.** Some shops, such as Rozetka, put every product into a cell of its own. AdShield hid only the product marked as an ad, and the cell stayed. Now the cell is hidden with it, and the next products move up
- **Sponsored products with many links are hidden too:** to other colours, sellers and reviews. They need a visible mark, a price and a place in a list of similar products. On the page of Rozetka used for the test, 14 of 14 marked products are hidden instead of 7
- A card that is alone in its list can still leave an empty place

## 3.12.2

The YouTube message about ad blockers no longer flashes before a video.

- **No flash.** The message was visible for about 0.3 s before the video came back. Now the player is shown from the start, and the message only if nothing helps
- **The video is requested again sooner:** 0.07 s after the refusal instead of 0.20 s (median of 8 videos, with a simulated refusal)
- A request that YouTube drops while it goes to another video is repeated

## 3.12.1

Videos that YouTube replaces with its message about ad blockers.

- **The message in the place of a video.** AdShield closed it only as a window. Now the video is also requested again, in up to four ways, when the message stands in the player itself
- **The message no longer covers a video that is ready.** YouTube leaves it there even when the video can play. It is now hidden, also in theater mode, and a video that was paused behind it goes on
- If YouTube refuses all four ways, the message stays. Shorts and embedded videos are not covered yet

## 3.12.0

A button that skips advertising by the creators themselves.

- **Skip sponsors in YouTube videos.** Two new switches in the settings, both off until you turn them on. One shows a "Skip sponsor" button while a sponsored part is playing, the other skips such parts by itself and lets you go back for five seconds. Works on YouTube, its mobile site, in embedded videos and in full screen
- The times come from the public database of [SponsorBlock](https://sponsor.ajay.app), where viewers mark and rate them. Videos that nobody has marked have no button
- The server gets four characters of a hash that fit many videos, not the video itself. It sees your IP address. More in [PRIVACY.md](PRIVACY.md)

## 3.11.0

Two large lists that AdShield had lost are back, and lists are only turned on by you.

### Fixes
- **The HaGeZi lists work again.** Their repository on GitHub was removed, and AdShield went on without them and without a word: about 136,000 ad and tracking servers and 74,000 domains of pop-up ads were missing. They now come from the official mirrors of the project on GitLab and Codeberg
- **A list that disappears is no longer dropped in silence.** AdShield tries its second address, keeps the rules in use for two weeks and names the missing list in the settings

### Your choice of lists
- **No regional list turns on by itself any more**, whatever the languages of the browser. Lists that are on now stay on, because AdShield cannot know whether you chose them. One click in the settings turns them off

### More ads are blocked
- Usual names of ad boxes, such as `ad-banner`, `ad-container` and `advertisement`, are hidden on every site. The public lists do this only on some sites
- Banners and frames that a site keeps in its own ad folders
- Two services that check for robots are never blocked, so that no site locks you out

## 3.10.1

Small optimizations, the same protection.

- **Less work on pages with many marked ads.** The search for words such as "Sponsored" measured the page while it was still being built. It now waits for the next frame. On n-tv.de the work of AdShield fell from 124 to 38 ms, on most other sites it is unchanged
- **The daily update with a regional list takes 0.3 s of work instead of 1.1 s** if nothing has changed: these lists and your own filters are only converted again after a change

## 3.10.0

Ads that look like ordinary content are found as well, and ads of local networks are blocked without any settings.

### More ads are blocked
- **Regional lists turn on by themselves** for the languages of the browser, at most three. Before, a German, Italian or Czech reader had to find them in the settings, and ads of local networks stayed. This happens once: a list that you turn off stays off
- **Sponsored cards.** A card in a list of articles or products is hidden if it carries a mark such as "Sponsored by", "Anzeige", "Реклама" or "Publicité". Links to the page for advertisers, menus, tables, forms and articles about advertising are left alone
- **Places with only the word "Advertisement"** are closed whatever their name is
- On the same 73 pages, 41 marked ads were visible with 3.9.0, and 4 now
- **35 more ad and tracking servers**, among them all of doubleclick.net, TikTok Ads, Unity Ads and usage data of Yahoo, Apple, Xiaomi, OPPO, realme and Huawei. Their owners can still use them on their own sites
- A list for Russian sites, so there are 23 regional lists
- Rules for AliExpress, Seznam, WELT, n-tv, BILD and Le Monde

### Fixes
- With a regional or custom list, the browser had to read all rules again after every daily update, even if nothing had changed

## 3.9.0

YouTube starts videos faster, empty places of ads disappear, and Google Analytics is simply blocked again.

### YouTube
- **The next video starts in about 0.35 s instead of 0.78 s**, as fast as without a blocker. Ads are now taken out of the answer of the server while it arrives. Before, AdShield waited for all of it
- **Mobile site:** a video on m.youtube.com could stand still for about 10 seconds before it started. It now starts in about a second
- Offers of YouTube itself are hidden: Premium banners, films and products next to and inside of the player
- Checked without a blocker and with AdShield: videos, search, playlists, Shorts, embedded videos, live streams, YouTube Music and the mobile site. No ads were left

### Other sites
- **Empty places of ads are closed.** Many sites keep a gap, often with the word "Advertisement", when an ad is blocked. On 30 sites 14 of 124 such gaps were left. A box is only closed if its name speaks of ads and it stays empty, and it opens again if something arrives in it

### Fixes
- **Google Analytics, Tag Manager, Ad Manager and similar scripts are blocked again** instead of being answered with a neutral copy. In 3.8.0 test pages reported "file size does not match the original". Copies are now used only on sites named by a filter list
- Exceptions for sites where such a copy breaks the page (`@@...$redirect-rule`) were ignored. They work now

### Filters
- Built-in lists from December 30, 2026
- AdGuard Base, AdGuard Tracking Protection, AdGuard Annoyances and Peter Lowe's list were tested on 86 sites and not added: of 6,516 requests that still load, each would have stopped 7 to 12

## 3.8.0

Ads disappear sooner, more cookie banners and ad walls are handled, and installing takes less work. All numbers compare this version with 3.7.0 on the same computer.

### Speed
- **Usual ad boxes are hidden before the browser draws them.** On 120 first visits to a test page, 3.7.0 drew the box every time and this version 14 times
- **Hidden twice as fast on a new site:** 11 ms instead of 22 ms, on a busy page 34 ms instead of 119 ms, and 11 ms instead of 21 ms when the extension was asleep
- **Setup after the installation** is ready in 5.3 s instead of 6.4 s and uses 13% less processor time
- Lists that have not changed since the last update are not converted again
- Memory is about the same: 2 to 5% more, for many more rules. The zip is 2.5 MB instead of 2.2 MB. On a site opened before, hiding takes about 1.6 ms longer, still before the ad is drawn

### Filters
- **All built-in lists are up to date**, from December 30, 2026
- **More of each list works.** Added: `:has()` and `:not()` with text inside, `:matches-css()`, `:matches-attr()`, `:xpath()`, styles, `$badfilter` in any position, `$csp`, `redirect-rule`, sites with any ending such as `shop.*`, and pop-up rules for whole addresses
- **Cookie banners:** on about 5,500 sites the banner is answered, not only hidden, so the page is not left locked. AdShield only refuses or allows what is necessary. **Rules that agree to everything are left out**, so a few sites that demand consent or payment keep their window
- **Annoyances:** fixes for almost 3,000 sites
- **Quiet stand-ins:** 20 neutral replacements from uBlock Origin for scripts such as Google Ad Manager, Analytics and video ads, so fewer sites break or notice the blocker
- **Clean links:** 158 tracking tags instead of 40

### Fixes
- Patterns with the `g` flag in fixes for single sites were treated as plain text and did nothing
- The Global Privacy Control signal is no longer added to images, fonts, styles and media, which cannot use it. Pages, frames, scripts and data requests still carry it

### For developers
- `python tests/features_test.py engine` checks the new filter syntax and actions. `--shard=1/4` runs a part of the regional lists
- The privacy audit waits until the first setup is finished

## 3.7.0

- **Lists are updated every day** instead of every week, so new ads and broken sites are fixed sooner. This also applies to regional and custom lists. Files that have not changed are not downloaded again
- If an update fails, it is repeated at the next check, within 6 hours. Until then the lists downloaded earlier stay in use
- Settings, filters and lists are kept. There is nothing to turn on

## 3.6.0

Smaller, with more filters than before.

### Size
- The zip is 2.2 MB instead of 2.8 MB, and the unpacked extension 2.9 MB instead of 3.4 MB
- The built-in lists are stored as `.lzma` files, which are a sixth smaller than gzip. The reader is our own, in `unpack.js`
- The two HaGeZi lists are no longer part of the built-in copy. Nothing changes after the first seconds: a new installation downloads them right away, as before. If the lists cannot be downloaded at all, EasyList, EasyPrivacy, uBlock Origin filters and the Fanboy lists still work from the built-in copy
- Fixes for single sites: rules that many sites share are stored once

### Filters
- **All built-in lists are up to date**, from December 27, 2026
- **Lists in several parts.** uBlock Origin splits its filters into files that include each other, and AdShield read only some of them. Now all parts are followed, also in regional and custom lists. The file for 2027 will be used as soon as it exists
- **Fixes for 23,000 sites** instead of 6,000. Many of them stop scripts that put ads back on news sites
- **New lists:** uBlock Origin filters for cookie banners and other annoyances
- **12 more regional lists:** Ukrainian, Czech and Slovak, Hungarian, Romanian, Lithuanian, Nordic, Greek, Arabic, Hebrew, Indonesian, Vietnamese and Korean
- Rules that differ only in the sites they work on are joined. The old and the new version made the same decision for each of 4,000 test requests

### For developers
- `tools/build_lists.py` refreshes the built-in lists, `tools/package.py` makes the zip files
- `tests/features_test.py` checks the features one by one, with and without a connection

## 3.5.1

- **New name in the store:** "AdShield AdBlocker – Block Ads, Trackers & Pop-ups", with a clearer description, so it is easier to find. In the menu and the dashboard it is still AdShield
- **Faster first start.** The built-in lists are unpacked in about a quarter less time: the large file of domains, which several lists share, is read once instead of once for each list
- **Less work on sites with a fix.** The browser is asked for its registered scripts once instead of twice
- **Lighter counters in the menu.** Numbers are no longer formatted from scratch in every frame of the animation
- The rules are exactly the same as in 3.5.0

## 3.5.0

- **Hide YouTube Playables**, a switch on the Protection page, off by default. It removes the games from the YouTube home page, search and menu, in all languages and without a reload

## 3.4.1

A hotfix for YouTube. The next planned updates still come from January 5, 2027.

- **YouTube: "Ad blockers are not allowed" window.** YouTube opens it after its page has found an ad blocker, and AdShield failed five of these checks. Ads are now removed only from real answers of the server, and the two requests that serve as a test get a harmless stand-in. The checks give the same results as in a browser without extensions
- Should the window open anyway, it is closed and the video goes on
- **Hide YouTube Shorts** works in all languages. The menu entry and the channel tab stayed where YouTube calls them something else than "Shorts", such as "YouTube Shorts" in Ukrainian

## 3.4.0

The last update of 2026. The next ones come from January 5, 2027. Happy New Year!

- **Twitch without ads in the stream (beta).** Twitch builds ads into the live video on its server. When one starts, AdShield opens a second, signed-out session of the same channel and shows its video instead. If every session has an ad, the ad is cut out, and the picture waits for the stream
- **No reload after an ad.** The player moves between the sessions without a restart and without a pause
- **Sponsors and paid places on Twitch.** The sponsor banner over the video, ads that press the video to the side, the big ad on the home page, banners in categories and paid channels in the lists are gone. Channels you follow stay
- **Language.** The right-click menu item keeps the chosen language after an update, and a backup includes the language
- **Credits.** The method for Twitch comes from [TwitchAdSolutions](https://github.com/pixeltris/TwitchAdSolutions) (MIT)
- **Twitch test.** 14 scenarios on a copy of Twitch and a check on the real one, every day in the Actions tab
- What a streamer shows in the picture, such as a sponsor's logo, is part of the video and stays
- Problems with Twitch? Please write to [github.com/vensemble/adshield/issues](https://github.com/vensemble/adshield/issues)

## 3.3.1

- **Smaller download.** The built-in lists are stored more compactly: the zip is a tenth smaller, with exactly the same rules
- **Less work on YouTube.** Rules for the same browser function now share one wrapper, and only scripts are looked up in new parts of the page. Calls of these functions take about half as long as before
- **Copy check.** A GitHub robot looks for copies of AdShield every day and reports them as issues. See [docs/copy-check.md](docs/copy-check.md)
- **New reports.** All checks in the Actions tab have badges, charts and an animated header
- **README:** AdShield is free forever, what is welcome in forks, and answers for reviewers
- **Lighter README.** Large pictures and two animations are now WebP without any loss of quality: 3.9 MB less to load

## 3.3.0

- **YouTube videos start at once.** The player now asks for videos without ads, so YouTube has nothing to wait for. Before, the ads were removed from the answer, and YouTube held the video back. YouTube Premium is left as it is
- **YouTube: black screen that kept reloading.** The rules from uBlock Origin that ask for a held video in another way were only half supported, so the player started over again and again. All of them work now, and the number of restarts is limited in case YouTube changes again
- **No more flashing ads in YouTube search.** Ads between the videos are hidden before the page is drawn. Before, they could stay visible for up to two seconds

## 3.2.0

### Speed
Median times on one computer, 3.1.0 → 3.2.0:
- Turning protection off or on: about 505 → 4 ms. The browser switches one ready rule instead of rewriting all of them
- Excluding a site: about 503 → 4 ms. The lasting rule is written half a minute later, so it does not hold up the page. Removing a saved exclusion still takes about half a second
- Searching a page with many links: 4.0 → 2.9 ms for 9,000 elements. A repeated address is no longer parsed again
- YouTube: the regular check for ads no longer searches the whole page when there is no player

### License
- Copyright notices in the code, and [NOTICE.md](NOTICE.md) with attribution terms under section 7 of the GPL
- [TRADEMARKS.md](TRADEMARKS.md): forks need their own name and icon

## 3.1.0

Smaller and faster, with the same protection: the old and the new version made the same decision for each of 54,251 test requests.

### Size
- The extension takes 3.6 MB instead of 16.7 MB, and the browser no longer builds an index of about 10 MB next to it
- Data in the browser profile: 13.3 MB instead of 20.9 MB
- Domains named by several lists are kept once, also across ads, trackers and pop-ups, and rules for a part of a blocked domain are left out
- The built-in lists are compressed, and the code of the site fixes is stored once instead of 24 times

### Speed
Median times on one computer, 3.0.3 → 3.1.0:
- Hiding an ad on a page that is still arriving: 220 → 40 ms. Pages are now searched while they load
- Script time on a heavy page with 6,000 elements and 8 frames: 25 → 17 ms. The load time of that page is the same
- Memory of the background worker: 5.5 → 3.3 MB
- Weekly list updates no longer hold up open pages: the work is split into pieces of up to 85 ms. Before, single steps took up to 540 ms. Handing the finished rules to the browser still takes one step of about 0.3 s

### Requirements
- Chromium 121 or newer: version 120 does not accept this many rules

## 3.0.3

- **Hide YouTube Shorts** now works at once in YouTube tabs that are already open. Before, Shorts stayed there until the page was reloaded, although the switch was on
- Turning the switch off, pausing protection or excluding YouTube brings Shorts back without a reload
- An open dashboard follows changes made in the menu
- When the browser starts, AdShield checks that its YouTube scripts and styles are in place and restores what is missing

## 3.0.2

### New
- Ads that appear later are hidden too: when a page turns an existing box into an ad by changing its class or id
- **Pause for 30 minutes** in the menu: protection comes back on its own
- **Report this site** in the menu opens a ready GitHub form with the site name, the version and the switches that are off
- **Hide YouTube Shorts**, a switch on the Protection page, off by default
- **My filters** shows the lines that will not work; a click selects the line

### Speed
Median times on one computer, 3.0.1 → 3.0.2:
- Switching Strict mode: 1637 → 2 ms. Only the rules that really changed are written
- Turning protection off or on: 862 → 585 ms. The lists stay in place
- Saving your own filter or a picked element: 569 → 80 ms. The built-in lists are no longer rebuilt
- Counting the active rules in the dashboard: 448 ms → less than 1 ms after the first time
- Page load time is the same

### Updating
- After replacing the files, press **Reload** on the AdShield card at `chrome://extensions`. Your settings stay

## 3.0.1

- Blocks banners that a site keeps on its own server, recognized by file names such as `ads_banner`
- The empty place of such banners is hidden, including old Flash banners
- Fresh built-in copy of the filter lists

## 3.0.0

### Protection from aggressive sites
- Pop-up chains: one click opens one tab. Extra tabs and pop-unders are closed, sign-in and payment windows stay
- Tab swaps: when a page opens itself in a new tab and turns the old one into an ad, the old page comes back
- Redirect chains: a tab opened by a script that jumps through three sites without a click is closed, and a forced redirect to a known ad domain is undone
- Invisible links that cover the whole page are removed before they catch a click

### Anti-adblock
- Fixes for more than 5,000 sites that detect ad blockers or insert ads with scripts, based on uBlock Origin filters
- Unknown "turn off your ad blocker" windows are removed and scrolling is restored

### Blocking
- Own filter list for floating, sticky, overlay, playable and dynamically inserted ads, fake download buttons and background ads
- Filters with `:has-text()`, `:upward()`, `:matches-path()`, `:min-text-length()`, `:remove-attr()`, `:remove-class()` and `:style()`, also in your own filters

### Speed
- Page load time and hiding time are the same as in 2.6
- Unchanged settings are no longer applied again: this took about half a second

## 2.6.1

- Fixed the shield in the menu: it looked switched off while protection was on

## 2.6.0

### Design
- New menu with an animated shield, one-tap tiles and instant answers
- New dashboard: four simple pages instead of six, with less text and more space
- The language is chosen in the menu, and an open dashboard follows it
- Animations respect the reduced motion setting and never run on web pages

### Blocking
- New **Annoyances** switch: newsletter pop-ups, chat bubbles, app banners and social buttons
- uBlock Origin filters for ads, privacy and known scam sites
- HaGeZi list of pop-up ad domains, also used to close pop-up tabs
- More filter syntax: `important`, `redirect`, `denyallow`, `to`, `method`, `badfilter`, `!#if` and short option names
- Empty stand-ins for ad scripts, so fewer sites notice the blocker

### Speed and fixes
- The index of hiding rules is read about twice as fast, although it holds almost twice as many rules
- Fixed `Extension context invalidated` errors on pages that were open during an update
- Pages that are already open are cleaned right after an installation or update, without a reload

## 2.5.1

- After a pause, ads are hidden almost twice as fast: rules for a site are loaded as soon as the navigation starts
- The next pages of a site hide known ads at once, before the page is scanned
- The same data is no longer read twice when a page has many frames

## 2.5.0

### Blocking
- Ads, trackers, cookie banners and ad pop-up tabs
- YouTube player ads
- Strict mode for social widgets, marketing tools and crypto miners
- Clean links: tracking tags are removed from addresses, and the Global Privacy Control signal is sent
- Regular expression filters

### Control
- Element picker: hide anything on a page with two clicks
- Dashboard with statistics, filter lists, your own filters and excluded sites
- Ten optional regional lists and custom lists by URL
- Keyboard shortcuts and a context menu item
- Backup and restore
- Nine interface languages

### Reliability and speed
- Every list updates on its own: an offline server does not hold back the rest, and the previous copy stays in use
- Changes are applied strictly in order, so quick clicks never get lost
- Hiding rules are stored in small pieces and read only for the current site
- Invisible counter frames are skipped
