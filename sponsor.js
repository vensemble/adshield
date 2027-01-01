// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
// Sponsored parts inside YouTube videos: offers a button that jumps to their end, or skips them at once, every time,
// and takes them out of the times that the player shows.
// Added to YouTube only while one of the two switches in the dashboard is on. The times come from the public
// database of SponsorBlock, https://sponsor.ajay.app, and are asked for by background.js.
(() => {
  'use strict';
  if (window.adshieldSponsor) return; // also added to tabs that were already open
  window.adshieldSponsor = true;

  const PATHS = /^\/(?:embed|live|v)\/([\w-]{11})(?:[/?]|$)/;
  const known = new Map(); // video -> answer of background.js, or its promise. Forgotten together with the page
  let video = '', answer = null; // answer: { parts: [[from, to, length of the video]], auto, text } or null
  let allowed = null; // the part that is played because of "undo", until it is left: { part, until }
  let last = NaN; // where the video was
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
    allowed = null;
    last = NaN;
    wish = null;
    hide();
    ownTimes();
    let got = await ask(id);
    for (let i = 1; i < 4 && id === video && got?.failed; i++) { // the database did not answer
      await new Promise((done) => setTimeout(done, i * 3000));
      if (id !== video) return;
      known.delete(id);
      got = await ask(id);
    }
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

  // The parts of this video: joined where they touch, without those that belong to another cut of it.
  function cuts(length) {
    if (!(length > 0 && length < Infinity)) return [];
    if (!(Math.abs(answer.length - length) < 1)) {
      answer.length = length;
      answer.cuts = [];
      for (const [from, to, of] of answer.parts) {
        if (of && Math.abs(of - length) >= 2) continue;
        const last = answer.cuts.at(-1), end = Math.min(to, length);
        if (last && from <= last[1] + 0.5) last[1] = Math.max(last[1], end);
        else if (end > from) answer.cuts.push([from, end]);
      }
    }
    return answer.cuts;
  }
  const jump = (media, to) => { media.currentTime = Math.min(to, media.duration); };

  function skipNow(player, media, part) {
    const now = media.currentTime, end = part[1];
    // A step back from behind the part goes on in front of it. Otherwise nobody could step back over a part.
    const before = part[0] - (end - now);
    if (last >= end - 0.5 && last - now <= 15 && before > 0) {
      hide();
      return jump(media, before);
    }
    jump(media, end);
    current = null;
    undo = { until: Date.now() + 5000 };
    show(player, answer.text.skipped, () => { allowed = { part, until: Date.now() + 3000 }; jump(media, part[0]); hide(); });
  }
  function look(media) {
    const player = media.closest('#movie_player');
    if (!player || !answer || player.classList.contains('ad-showing')) return hide();
    lookAt(player, media);
    last = media.currentTime;
    if (answer.auto) showTimes(player, media);
  }
  function lookAt(player, media) {
    const now = media.currentTime, parts = cuts(media.duration);
    const inside = parts.find((p) => now >= p[0] && now < p[1] - 0.1);
    if (wish && media.readyState > 1) {
      const again = inside === wish.part && Date.now() < wish.until;
      wish = null;
      if (again) return jump(media, inside[1]);
    }
    if (allowed && inside !== allowed.part && Date.now() > allowed.until) allowed = null;
    if (inside) {
      if (wish) return; // still loading
      // Every time, not only the first: while it loads, the player may go back to the old place.
      if (answer.auto && inside !== allowed?.part) return skipNow(player, media, inside);
      if (current !== inside) hide();
      current = inside;
      show(player, answer.text.skip, () => { allowed = null; wish = { part: inside, until: Date.now() + 10000 }; jump(media, inside[1]); hide(); }); // also moves it to and from full screen
      return;
    }
    if (undo ? Date.now() > undo.until : current) hide();
    // "timeupdate" comes four times a second: the last moment before a part is waited for exactly.
    const next = answer.auto && !media.paused && !timer && parts.find((p) => p[0] > now && p[0] - now < 0.4 && p !== allowed?.part);
    if (next) timer = setTimeout(() => { timer = 0; look(media); }, (next[0] - now) * 1000 / media.playbackRate + 5);
  }

  // ---------- The times in the player, as if the parts were not in the video ----------

  const TIME = /^\d+(?::\d\d){1,2}$/;
  const HOVER = '.ytp-tooltip-text, .ytp-tooltip-progress-bar-pill-time-stamp';
  let times = null; // { player, seen: observer, length: [element, its own text, the text from here] }
  const without = (time, parts) => parts.reduce((left, [from, to]) => left - Math.max(0, Math.min(time, to) - from), time);
  function clock(time) {
    const s = Math.max(0, Math.floor(time)), two = (n) => String(n).padStart(2, '0');
    return s < 3600 ? `${Math.floor(s / 60)}:${two(s % 60)}` : `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
  }
  const write = (el, text) => { if (el.textContent !== text) el.textContent = text; };
  function showTimes(player, media, changed = []) {
    const parts = answer?.auto && !player.classList.contains('ad-showing') ? cuts(media.duration) : [];
    if (!parts.length) return;
    if (times?.player !== player) {
      ownTimes();
      const seen = new MutationObserver((records) => showTimes(player, player.querySelector('video') ?? media, records));
      times = { player, seen, length: null };
      for (const el of player.querySelectorAll(`.ytp-time-contents, ${HOVER}`)) seen.observe(el, { childList: true, characterData: true, subtree: true });
    }
    const now = player.querySelector('.ytp-time-current'), length = player.querySelector('.ytp-time-duration');
    const all = without(media.duration, parts), at = without(media.currentTime, parts);
    if (now) write(now, now.textContent.startsWith('-') ? `-${clock(all - at)}` : clock(at));
    if (length && TIME.test(length.textContent)) {
      if (length.textContent !== clock(all)) times.length = [length, length.textContent, clock(all)];
      write(length, clock(all));
    }
    // The time under the pointer. Only what the player has just written is turned.
    for (const el of new Set(changed.map(({ target }) => (target.nodeType === 1 ? target : target.parentElement)?.closest(HOVER)))) {
      const text = el?.textContent.trim();
      if (TIME.test(text)) write(el, clock(without(text.split(':').reduce((sum, n) => sum * 60 + Number(n), 0), parts)));
    }
    times.seen.takeRecords(); // the changes made here
  }
  function ownTimes() {
    if (!times) return;
    times.seen.disconnect();
    const [el, own, text] = times.length ?? [];
    if (el?.textContent === text) write(el, own); // otherwise the player already shows the next video
    times = null;
  }

  function lookNow() {
    const media = document.querySelector('#movie_player video');
    if (answer && media) look(media);
  }
  document.addEventListener('fullscreenchange', lookNow); // a paused video tells nothing on its own
  for (const type of ['timeupdate', 'seeking', 'seeked', 'playing']) {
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
