# Privacy

AdShield does not collect, send or sell any data.

- **No servers.** The project has no backend, analytics or accounts.
- **Network requests.** Apart from the Twitch and SponsorBlock requests described below, the extension only downloads filter lists: from `easylist.to`, `secure.fanboy.co.nz`, `raw.githubusercontent.com` and `gitlab.com` (or `codeberg.org` if that fails), and from the addresses of regional or custom lists. Regional and custom lists are only turned on by you. The hosts of these lists see your IP address, as with any download.
- **Twitch.** When an ad starts in a live stream, the open Twitch page asks Twitch for the same channel a second time. These requests go only to Twitch, with the name of the channel and a random number instead of your device, without your account and cookies. Twitch sees your IP address, as it does for the stream itself.
- **Sponsored parts of YouTube videos.** Off until you turn on one of the two switches for sponsors. Then every YouTube video you open is looked up in the public SponsorBlock database at `sponsor.ajay.app`. Only the first four characters of a hash of the video are sent. They fit many videos (56 to 76 in our checks), so the server only learns that yours is one of them. It sees your IP address. No account, cookies or identifiers are sent, and the answers are not saved on your device.
- **Report this site.** Only when you press this button, a form on `github.com` opens with the site name, the AdShield and browser versions and the switches that are off. GitHub receives them when the form opens. The full page address is not included, and nothing is published until you submit the form.
- **Stored on your device.** Settings, your filters, excluded sites and daily counts of blocked requests. Addresses of pages you visit are not recorded.
- **Kept in memory only.** Hiding rules that were useful on recently opened sites, together with the site names, to hide ads faster on the next page. The address of an open tab and the last clicked link, to tell ads from the tabs you wanted. They are erased when the browser closes and are never saved for private windows.
- **Cookie banners.** On sites known to the lists, AdShield refuses the banner for you: it presses the "reject" or "only necessary" button, or saves that answer in the cookies or storage of the site. The answer goes only to the site itself. Rules that would agree to everything are left out. You can turn this off with the cookie banner switch.
- **Clean links.** Adds the `Sec-GPC: 1` header to pages, frames, scripts and data requests, which asks sites not to sell or share your data. You can turn it off in the menu.

## Permissions

| Permission | Why it is needed |
|---|---|
| Access to all sites | Hide ads on any page and block requests |
| `declarativeNetRequest`, `declarativeNetRequestFeedback` | Block requests and show how many were blocked |
| `scripting` | Insert hiding rules, stop blocker detection on some sites and start the element picker |
| `storage`, `unlimitedStorage` | Keep settings and filter lists |
| `alarms` | Update lists daily and end a pause |
| `webNavigation` | Close ad pop-up tabs, undo forced redirects and count blocked requests |
| `contextMenus` | "Block element" in the right-click menu |
