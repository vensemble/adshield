# Changelog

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
