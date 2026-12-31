# Notice

AdShield — Ad Blocker
Copyright (C) 2026 vensemble and AdShield contributors
Original project: https://github.com/vensemble/adshield

AdShield is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License, version 3, as published by the Free Software Foundation. It is distributed without any warranty. The full text is in [LICENSE](LICENSE).

## If you publish a copy or a modified version

The license requires you, among other things, to:

- keep the copyright and license notices
- say clearly that you changed the program, and when
- license the whole work under GPL-3.0 and give its users the complete source code, also when it is distributed through an extension store

## Additional terms under section 7 of the GPL

These terms apply to the material written for AdShield by its copyright holder, starting with version 3.2.0. They do not apply to the third-party material listed below.

1. **Attribution (section 7b).** Keep this notice, including the link to the original project, in the source code. If your version has a user interface that shows legal notices, show there: "Based on AdShield by vensemble, https://github.com/vensemble/adshield".
2. **Origin (section 7c).** Do not misrepresent the origin of the program. Mark modified versions in a reasonable way as different from the original.
3. **Names and logos (section 7e).** The license grants no rights under trademark law to the name "AdShield" or the AdShield icon. See [TRADEMARKS.md](TRADEMARKS.md).

## Third-party material

The files in `data/` and `scriptlets/` contain or are made from filter lists by other authors, under their own licenses. They are listed in [README.md](README.md#-built-on-open-sources).

Most files in `noop/` are neutral stand-ins for ad and tracking scripts, taken unchanged from uBlock Origin, https://github.com/gorhill/uBlock, Copyright (C) Raymond Hill and contributors, GPL-3.0-or-later. `noop/google-ima.js` is based on a shim from Mozilla's web compatibility extension, under the Mozilla Public License 2.0. The notices are kept in the files.

`twitch.js` is written for AdShield. Its method (spare sessions of the same channel, the kinds of players to ask for and requests without an account) comes from TwitchAdSolutions by pixeltris and contributors, https://github.com/pixeltris/TwitchAdSolutions, and its fork by ryanbr, https://github.com/ryanbr/TwitchAdSolutions. Both are published under the MIT License, Copyright (c) 2020-present TwitchAdSolutions Contributors.

`sponsor.js` is written for AdShield. While its switch is on, it uses the public database of SponsorBlock, https://sponsor.ajay.app, by Ajay Ramachandran and contributors, licensed under CC BY-NC-SA 4.0. No part of the database is included in AdShield.
