// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
// Sponsored parts inside YouTube videos: offers a button that jumps to their end, or skips them at once.
// Added to YouTube only while one of the two switches in the dashboard is on. The times come from the public
// database of SponsorBlock, https://sponsor.ajay.app, and are asked for by background.js.
(() => {
  'use strict';
  if (window.adshieldSponsor) return; // also added to tabs that were already open
  window.adshieldSponsor = true;

  const PATHS = /^\/(?:embed|live|v)\/([\w-]{11})(?:[/?]|$)/;
  const known = new Map(); // video -> answer of background.js, or its promise. Forgotten together with the page
  let video = '', answer = null; // answer: { parts: [[from, to, length of the video]], auto, text } or null
  let skipped = new Set(); // parts that were skipped by themselves: who goes back wants to see them
  let wish = null; // a skip that the player has not carried out yet: while it loads, it may go back to the old place
  let current = null, undo = null, timer = 0, button = null;

  // The small player goes on while other pages of YouTube are open, so an address without a video changes nothing.
  const videoOf = ({ pathname, searchParams }) => (pathname === '/watch' ? searchParams.get('v') : PATHS.exec(pathname)?.[1]) ?? '';

  function ask(id) {
    if (!known.has(id)) {
      known.set(id, Promise.resolve().then(() => chrome.runtime.sendMessage({ type: 'sponsors', video: id })).catch(() => null));
    }
    return known.get(id);
  }
  async function follow() {
    const id = videoOf(new URL(location.href));
    if (!id || id === video) return;
    video = id;
    answer = null;
    skipped = new Set();
    wish = null;
    hide();
    const got = await ask(id);
    if (id !== video) return; // the next video was faster
    answer = got?.parts?.length ? got : null;
    lookNow();
  }

  // ---------- The button ----------

  function show(player, label, press) {
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'adshield-skip';
      // The player takes a click on anything inside it for "pause".
      for (const type of ['pointerdown', 'mousedown', 'touchstart', 'touchend', 'dblclick', 'keydown', 'keyup']) button.addEventListener(type, (e) => e.stopPropagation());
      button.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); button.press?.(); });
    }
    button.press = press;
    if (button.textContent !== label) button.textContent = label;
    // Embedded and mobile players have a layer of controls that would cover anything inside the player.
    let place = document.querySelector('#player-controls, #player-control-container')?.parentElement ?? player;
    const full = document.fullscreenElement; // nothing outside of it is drawn
    if (full && !full.contains(place)) place = full;
    if (button.parentNode !== place) place.append(button);
  }
  function hide() {
    clearTimeout(timer);
    timer = 0;
    current = undo = null;
    button?.remove();
  }

  // ---------- While the video plays ----------

  const same = (part, length) => !part[2] || Math.abs(part[2] - length) < 2; // the times belong to another cut of the video
  const jump = (media, to) => { media.currentTime = Math.min(to, media.duration); };

  function skipNow(player, media, part) {
    skipped.add(part);
    jump(media, part[1]);
    current = null;
    const { text } = answer;
    undo = { until: Date.now() + 5000 };
    show(player, text.skipped, () => { jump(media, part[0]); hide(); });
  }
  function look(media) {
    const player = media.closest('#movie_player');
    if (!player || !answer || player.classList.contains('ad-showing')) return hide();
    const now = media.currentTime, length = media.duration;
    const inside = answer.parts.find((p) => now >= p[0] && now < p[1] - 0.5 && same(p, length));
    if (wish && media.readyState > 1) {
      const again = inside === wish.part && Date.now() < wish.until;
      wish = null;
      if (again) return jump(media, inside[1]);
    }
    if (inside) {
      if (wish) return; // still loading
      if (answer.auto && !skipped.has(inside)) return skipNow(player, media, inside);
      if (current !== inside) hide();
      current = inside;
      show(player, answer.text.skip, () => { wish = { part: inside, until: Date.now() + 10000 }; jump(media, inside[1]); hide(); }); // also moves it to and from full screen
      return;
    }
    if (undo ? Date.now() > undo.until : current) hide();
    // "timeupdate" comes four times a second: the last moment before a part is waited for exactly.
    const next = answer.auto && !media.paused && !timer && answer.parts.find((p) => p[0] > now && p[0] - now < 0.4 && !skipped.has(p) && same(p, length));
    if (next) timer = setTimeout(() => { timer = 0; look(media); }, (next[0] - now) * 1000 / media.playbackRate + 5);
  }

  function lookNow() {
    const media = document.querySelector('#movie_player video');
    if (answer && media) look(media);
  }
  document.addEventListener('fullscreenchange', lookNow); // a paused video tells nothing on its own
  for (const type of ['timeupdate', 'seeking', 'seeked']) {
    document.addEventListener(type, ({ target }) => {
      follow();
      if (target instanceof HTMLVideoElement && (answer || current || undo)) look(target);
    }, true);
  }
  follow(); // asked before the video starts

  // The switches also work in pages that are already open.
  chrome.storage.onChanged.addListener((change, area) => {
    if (area !== 'local' || !(change.groups || change.enabled || change.sites)) return;
    known.clear();
    video = '';
    follow();
  });
})();
