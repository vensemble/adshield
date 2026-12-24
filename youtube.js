// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
// Runs in the YouTube page itself: removes ads from the player data.
(() => {
  'use strict';
  const AD_KEYS = ['adPlacements', 'adSlots', 'playerAds', 'adBreakHeartbeatParams'];

  function prune(o) {
    if (!o || typeof o !== 'object') return o;
    if (Array.isArray(o)) {
      if (o.length < 20) o.forEach((x) => x?.playerResponse && prune(x));
      return o;
    }
    for (const k of AD_KEYS) if (k in o) delete o[k];
    if (o.playerResponse) prune(o.playerResponse);
    return o;
  }

  JSON.parse = new Proxy(JSON.parse, {
    apply: (fn, self, args) => prune(Reflect.apply(fn, self, args)),
  });
  Response.prototype.json = new Proxy(Response.prototype.json, {
    apply: (fn, self, args) => Reflect.apply(fn, self, args).then(prune),
  });

  let initial;
  try {
    Object.defineProperty(window, 'ytInitialPlayerResponse', {
      configurable: true,
      get: () => initial,
      set: (v) => { initial = prune(v); },
    });
  } catch { /* already defined by the page */ }

  // Fallback: if an ad still starts, skip it.
  let mutedByUs = false;
  const players = document.getElementsByClassName('html5-video-player'); // live: the page is not searched every time
  setInterval(() => {
    const player = players[0];
    const video = player?.querySelector('video');
    if (!video) return;
    if (player.classList.contains('ad-showing')) {
      if (!video.muted) { video.muted = true; mutedByUs = true; }
      player.querySelector('.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern')?.click();
      if (Number.isFinite(video.duration) && video.currentTime < video.duration - 0.2) {
        video.currentTime = video.duration - 0.1;
      }
    } else if (mutedByUs) {
      video.muted = false;
      mutedByUs = false;
    }
  }, 300);
})();
