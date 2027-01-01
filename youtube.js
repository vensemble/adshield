// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
// Runs in the YouTube page itself and keeps ads out of the player, in five steps:
// 1. the player asks for videos without ads, so they start at once;
// 2. ads that come anyway are removed from the answer. YouTube then holds the video back for a while;
// 3. the rules from uBlock Origin (scriptlets/3.js) notice that and ask again in other ways;
// 4. an ad that still starts is muted and skipped;
// 5. the "Ad blockers are not allowed" window is closed, should YouTube still open it. If the message stands in the place
//    of the video, the video is requested again in other ways.
// YouTube shows that message only after its page has found an ad blocker. To find one, the page reads answers with
// invented ads and looks whether the ads are gone. So only real answers of the server are changed here, never what
// the page reads with JSON.parse or response.json() on its own.
// The window itself must not be cut out of the answer: the answer is signed, and the video would show an error instead.
(() => {
  'use strict';
  const AD_KEYS = ['adPlacements', 'adSlots', 'playerAds', 'adBreakHeartbeatParams'];
  const isObject = (v) => typeof v === 'object' && v !== null;
  // A Proxy keeps toString() native, so the page cannot tell that the function was changed.
  const wrap = (owner, name, apply) => { owner[name] = new Proxy(owner[name], { apply }); };

  // ---------- 1. Asking for videos without ads ----------

  const NO_ADS = '\x78\x01'; // field 15 = 1 of the request parameters
  const isPremium = () => window.ytInitialData?.topbar?.desktopTopbarRenderer?.logo?.topbarLogoRenderer?.iconImage?.iconType === 'YOUTUBE_PREMIUM_LOGO';

  // The parameters are a list of fields in base64: the new one is added to those that are there.
  function withNoAds(params) {
    let fields = '';
    try { fields = atob(decodeURIComponent(params ?? '').replaceAll('-', '+').replaceAll('_', '/')); } catch { /* unknown format: replaced */ }
    return btoa(fields + NO_ADS).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  }
  function askForNoAds(request) {
    const client = request.context?.client;
    if (client?.clientName !== 'WEB' && client?.clientName !== 'MWEB') return; // MWEB: m.youtube.com
    // A new video on an open page is requested together with the rest of the page, everything else alone.
    const video = request.watchNextRequest ? request.playerRequest : request.attestationRequest && request.playbackContext ? request : null;
    if (!isObject(video) || video.params?.startsWith('YAHI')) return; // YAHI: a preview under the mouse
    if (/channel|oaeb|eafg/.test(client.userAgent) || isPremium()) return; // step 3 is already trying another way
    if (way === 0) video.params = withNoAds(video.params);
    else if (WAYS[way]) video.params = WAYS[way];
    asked.set(video.videoId, Date.now());
  }
  // Other ways to ask, for step 5. The one that helped is kept for the next videos.
  // 0: as above, 1 and 2: parameters that uBlock Origin uses as well, 3: exactly as the page does. The last two bring ads
  // again, and YouTube may hold the video back when they are removed.
  const WAYS = ['', 'eAFgAQ', 'oAEBogYBLg', ''];
  let way = 0;
  // Such a video would start without sound, like a preview. Real previews of other videos stay silent.
  const asked = new Map(); // video -> time of the request
  function keepSound(answer) {
    const audio = answer.playerConfig?.audioConfig;
    if (audio?.muteOnStart && Date.now() - asked.get(answer.videoDetails?.videoId) < 15000) delete audio.muteOnStart;
  }
  wrap(JSON, 'stringify', (fn, self, args) => {
    if (isObject(args[0]) && args[0].context) { try { askForNoAds(args[0]); } catch { /* sent as it is */ } }
    return Reflect.apply(fn, self, args);
  });

  // The first video comes inside the page, with ads. It is requested again as soon as there is a player.
  function startAgain({ videoDetails, playerConfig }) {
    const { startSeconds, startPaused } = playerConfig?.playbackStartConfig ?? {};
    if (!videoDetails?.videoId || location.pathname !== '/watch') return;
    let tries = 0;
    const timer = setInterval(() => {
      const player = document.getElementById('movie_player');
      if (typeof player?.loadVideoById === 'function') {
        const same = (player.getVideoData?.()?.video_id || videoDetails.videoId) === videoDetails.videoId; // or the user was faster
        if (same) player[startPaused ? 'cueVideoById' : 'loadVideoById'](videoDetails.videoId, startSeconds || undefined);
      } else if (++tries < 1000) return;
      clearInterval(timer);
    }, 5);
  }

  // ---------- 2. Removing ads from the answers ----------

  function prune(o) {
    if (!isObject(o)) return o;
    if (Array.isArray(o)) {
      if (o.length < 20) for (const x of o) if (x?.playerResponse) prune(x);
      return o;
    }
    for (const k of AD_KEYS) if (k in o) delete o[k];
    if (o.playerConfig) keepSound(o);
    if (o.playerResponse) prune(o.playerResponse);
    return o;
  }

  const ANSWERS = /^https:\/\/[\w.-]+\.youtube(?:-nocookie)?\.com\/(?:youtubei\/v1\/(?:player|get_watch)|playlist|watch)(?:\?|$)/;
  // The page also asks for "data:" addresses and pretends that they belong to the server: the browser knows better.
  const realUrl = Object.getOwnPropertyDescriptor(Response.prototype, 'url').get;
  // The server sends the video first and the rest of the page up to half a second later, and the player starts with the
  // first part. So the answer is not collected and read as a whole: the names of ads are changed while it passes through,
  // and the player does not find them.
  const NAMES = new RegExp(`"(?:${AD_KEYS.join('|')})"(?=\\s*:)|"muteOnStart"(?=\\s*:)|"enforcementMessageViewModel"(?=\\s*:)|"videoDetails"\\s*:\\s*\\{\\s*"videoId"\\s*:\\s*"([\\w-]+)"`, 'g');
  // The end of a piece that may be the start of such a name. Nothing else is kept back: the player waits for every bracket.
  const CUT = /"(?:[a-zA-Z]{0,27}"?\s*|videoDetails"\s*:\s*(?:\{\s*(?:"[a-zA-Z]{0,7}(?:"\s*(?::\s*(?:"[\w-]{0,20}"?)?)?)?)?)?)$/;
  function withoutAds() {
    const decoder = new TextDecoder(), encoder = new TextEncoder();
    let rest = '', video = '';
    const change = (text) => text.replace(NAMES, (name, id) => {
      if (id) { video = id; return name; }
      if (name === '"muteOnStart"') return Date.now() - asked.get(video) < 15000 ? '"no_mute"' : name;
      if (name === '"enforcementMessageViewModel"') { hurry(); return name; } // step 5 has work to do
      return '"no_ads"';
    });
    return new TransformStream({
      transform(chunk, out) {
        const text = rest + decoder.decode(chunk, { stream: true });
        const from = Math.max(0, text.length - 100), cut = text.slice(from).search(CUT);
        rest = cut < 0 ? '' : text.slice(from + cut);
        out.enqueue(encoder.encode(change(cut < 0 ? text : text.slice(0, from + cut))));
      },
      flush(out) { out.enqueue(encoder.encode(change(rest + decoder.decode()))); },
    });
  }
  function clean(response) {
    if (!response.ok || !response.body || !ANSWERS.test(realUrl.call(response))) return response;
    try {
      const { status, statusText, headers, url, type } = response;
      const changed = new Response(response.body.pipeThrough(withoutAds()), { status, statusText, headers });
      return Object.defineProperties(changed, { url: { value: url }, type: { value: type } });
    } catch { return response; }
  }
  wrap(window, 'fetch', (fn, self, args) => Reflect.apply(fn, self, args).then(clean));

  // The page also counts it as an ad blocker when the advertising id of Google cannot be loaded.
  // It gets the answer of a visitor without an id, and nothing is sent to Google.
  const NO_ID = `data:application/json,${encodeURIComponent(")]}'\n\n" + '{"id":"","type":4}')}`;
  wrap(XMLHttpRequest.prototype, 'open', (fn, self, args) => {
    if (/^(?:https:)?\/\/googleads\.g\.doubleclick\.net\/pagead\/id(?:\?|$)/.test(args[1])) args[1] = NO_ID;
    return Reflect.apply(fn, self, args);
  });

  let initial;
  try {
    Object.defineProperty(window, 'ytInitialPlayerResponse', {
      configurable: false, // otherwise the rules of step 3 would replace it
      get: () => initial,
      set(v) {
        const hasAds = isObject(v) && ['adPlacements', 'adSlots', 'playerAds'].some((k) => k in v);
        initial = prune(v);
        if (isWall(v)) hurry();
        else if (hasAds) startAgain(v);
      },
    });
  } catch { /* already defined by the page */ }

  // ---------- 3. A limit for asking again ----------

  // If YouTube changes and no way helps, the video must not start over for ever: it begins after about 20 seconds instead.
  const MAX_RELOADS = 5;
  const limited = new WeakSet();
  let asking = false; // step 5 counts on its own
  function limitReloads(player) {
    if (limited.has(player) || typeof player.loadVideoById !== 'function') return;
    limited.add(player);
    let last = '', count = 0;
    player.addEventListener('playing', () => { count = 0; }, true);
    wrap(player, 'loadVideoById', (fn, self, args) => {
      if (asking) return Reflect.apply(fn, self, args);
      const id = String(args[0]?.videoId ?? args[0]);
      count = id === last ? count + 1 : 1;
      last = id;
      return count > MAX_RELOADS ? undefined : Reflect.apply(fn, self, args);
    });
  }

  // ---------- 4. Skipping an ad that still starts ----------

  let mutedByUs = false;
  function skipAd(player, video) {
    if (player.classList.contains('ad-showing')) {
      if (!video.muted) { video.muted = true; mutedByUs = true; }
      player.querySelector('.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern')?.click();
      if (Number.isFinite(video.duration) && video.currentTime < video.duration - 0.2) video.currentTime = video.duration - 0.1;
    } else if (mutedByUs) {
      video.muted = false;
      mutedByUs = false;
    }
  }

  // ---------- 5. Closing the window about ad blockers ----------

  const walls = document.getElementsByTagName('ytd-enforcement-message-view-model'); // live as well
  function closeWall() {
    const dialog = walls[0]?.closest('tp-yt-paper-dialog');
    if (!dialog?.offsetHeight) return;
    dialog.close?.(); // takes the dark layer away as well. Not removed: YouTube uses the same window again
    document.getElementById('movie_player')?.playVideo?.();
  }

  // The message can also stand in the place of the video. Then the server has sent no video at all, and closing the message
  // would leave a black box: the video has to be requested again. Each way is tried once, then the message is shown.
  // Until then youtube.css hides it and shows the player, so that it does not flash. The page itself does not notice that
  // the video plays again and would keep the message in front of it.
  const isWall = (answer) => !!answer?.playabilityStatus?.errorScreen?.enforcementMessageViewModel;
  let refused, refusedAt = 0, refusedId = '', tries = 0, repeats = 0, sentAt = 0, covered = false;
  function passWall() {
    const player = document.getElementById('movie_player');
    const answer = location.pathname === '/watch' ? player?.getPlayerResponse?.() : null;
    const status = answer?.playabilityStatus?.status, wall = isWall(answer);
    const query = new URLSearchParams(location.search), id = query.get('v');
    // While the page goes to another video, the player and the address can name different ones for a moment.
    if (wall && id && typeof player.loadVideoById === 'function' && (player.getVideoData?.()?.video_id || id) === id) {
      const now = Date.now(), isNew = answer !== refused; // the same answer is counted only once
      if (isNew) {
        refused = answer;
        refusedAt = now;
        repeats = 0;
        if (id !== refusedId) { refusedId = id; tries = 0; }
        if (++tries <= WAYS.length) way = (way + 1) % WAYS.length;
      }
      // A request replaces the answer at once. If the old one is still there, the page has dropped the request: once more.
      if (tries <= WAYS.length && (isNew || (now - sentAt > 200 && ++repeats <= 5))) {
        sentAt = now;
        asking = true; // not stopped by the limit of step 3
        try { player.loadVideoById(id, answer.playerConfig?.playbackStartConfig?.startSeconds || seconds(query.get('t'))); } finally { asking = false; }
      }
    }
    // The message is shown where nothing is tried, when nothing helped, and when the video cannot be played for another reason.
    const gaveUp = wall && answer === refused && (tries > WAYS.length || Date.now() - refusedAt > 5000);
    const show = location.pathname !== '/watch' || gaveUp || (!!status && status !== 'OK' && !wall);
    if (show !== document.documentElement.hasAttribute('data-adshield-wall')) document.documentElement.toggleAttribute('data-adshield-wall', show);

    const before = covered;
    covered = status === 'OK' && [...walls].some((w) => w.closest('#error-screen:not([hidden])'));
    if (covered && !before && player.getPlayerState?.() === 2) player.playVideo?.(); // 2: paused behind the message
  }
  // After a refusal every moment counts: for a few seconds the player is looked at much more often.
  let hurryFrom = 0, hurryTimer = 0;
  function hurry() {
    hurryFrom = Date.now();
    hurryTimer ||= setInterval(() => {
      passWall();
      if (Date.now() - hurryFrom > 8000 || (covered && refusedAt >= hurryFrom)) { clearInterval(hurryTimer); hurryTimer = 0; }
    }, 20);
  }
  // "90", "90s" or "1h2m3s"
  function seconds(time) {
    const [, h = 0, m = 0, s = 0] = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(time ?? '') ?? [];
    return h * 3600 + m * 60 + +s || undefined;
  }

  const players = document.getElementsByClassName('html5-video-player'); // live: the page is not searched every time
  setInterval(() => {
    closeWall();
    passWall();
    const player = players[0];
    const video = player?.querySelector('video');
    if (!video) return;
    limitReloads(player);
    skipAd(player, video);
  }, 300);
})();
