# Privacy

AdShield does not collect, send or sell any data.

- **No servers.** The project has no backend, analytics or accounts.
- **Network requests.** Apart from the Twitch requests described below, the extension only downloads filter lists: from `easylist.to`, `secure.fanboy.co.nz` and `raw.githubusercontent.com`, and from the addresses of regional or custom lists. Regional lists for the languages of your browser are turned on automatically once, others only by you. The hosts of these lists see your IP address, as with any download.
- **Twitch.** When an ad starts in a live stream, the open Twitch page asks Twitch for the same channel a second time. These requests go only to Twitch, with the name of the channel and a random number instead of your device, without your account and cookies. Twitch sees your IP address, as it does for the stream itself.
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
