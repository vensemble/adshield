# Changelog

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
