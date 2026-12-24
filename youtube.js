// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
// Runs in the YouTube page itself and keeps ads out of the player, in four steps:
// 1. the player asks for videos without ads, so they start at once;
// 2. ads that come anyway are removed from the answer. YouTube then holds the video back for a while;
// 3. the rules from uBlock Origin (scriptlets/3.js) notice that and ask again in other ways;
// 4. an ad that still starts is muted and skipped.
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
    if (client?.clientName !== 'WEB') return;
    // A new video on an open page is requested together with the rest of the page, everything else alone.
    const video = request.watchNextRequest ? request.playerRequest : request.attestationRequest && request.playbackContext ? request : null;
    if (!isObject(video) || video.params?.startsWith('YAHI')) return; // YAHI: a preview under the mouse
    if (/channel|oaeb|eafg/.test(client.userAgent) || isPremium()) return; // step 3 is already trying another way
    video.params = withNoAds(video.params);
    asked.set(video.videoId, Date.now());
  }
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
  wrap(JSON, 'parse', (fn, self, args) => prune(Reflect.apply(fn, self, args)));
  wrap(Response.prototype, 'json', (fn, self, args) => Reflect.apply(fn, self, args).then(prune));

  let initial;
  try {
    Object.defineProperty(window, 'ytInitialPlayerResponse', {
      configurable: false, // otherwise the rules of step 3 would replace it
      get: () => initial,
      set(v) {
        const hasAds = isObject(v) && ['adPlacements', 'adSlots', 'playerAds'].some((k) => k in v);
        initial = prune(v);
        if (hasAds) startAgain(v);
      },
    });
  } catch { /* already defined by the page */ }

  // ---------- 3. A limit for asking again ----------

  // If YouTube changes and no way helps, the video must not start over for ever: it begins after about 20 seconds instead.
  const MAX_RELOADS = 5;
  const limited = new WeakSet();
  function limitReloads(player) {
    if (limited.has(player) || typeof player.loadVideoById !== 'function') return;
    limited.add(player);
    let last = '', count = 0;
    player.addEventListener('playing', () => { count = 0; }, true);
    wrap(player, 'loadVideoById', (fn, self, args) => {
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

  const players = document.getElementsByClassName('html5-video-player'); // live: the page is not searched every time
  setInterval(() => {
    const player = players[0];
    const video = player?.querySelector('video');
    if (!video) return;
    limitReloads(player);
    skipAd(player, video);
  }, 300);
})();
