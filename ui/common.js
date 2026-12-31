// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
'use strict';
// Shared by the menu and the dashboard: language, icons, numbers and messages to the service worker.
const $ = (id) => document.getElementById(id);
let lang = 'en';
const T = (key, value) => translate(lang, key, value);
// Creating a formatter is slow, and the counters need one for every frame: each is made once.
const formats = {};
const number = (n) => {
  const big = n >= 1000000;
  return (formats[lang + big] ??= new Intl.NumberFormat(lang, big ? { notation: 'compact', maximumFractionDigits: 1 } : {})).format(n);
};
const ask = (type, data) => chrome.runtime.sendMessage({ ...data, type })
  .then((r) => r ?? { ok: false, error: 'no response' }, (e) => ({ ok: false, error: e.message }));
const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };

const GROUP_ICONS = {
  ads: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m8 15 2.500-6 2.500 6M8.800 13h3.400M16 9v6"/>',
  privacy: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',
  cookies: '<path d="M20.500 12.500A8.500 8.500 0 1 1 11.500 3.500a4 4 0 0 0 4.500 4.500 4 4 0 0 0 4.500 4.500z"/><path d="M8.500 10v.01M9 15v.01M14 15.500v.01"/>',
  annoyances: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4.500 3.500V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="m10 9 4 4m0-4-4 4"/>',
  links: '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700L12 7"/><path d="M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700L12 17"/>',
  strict: '<path d="M13 2.500 5 13.500h6l-1 8 8-11h-6z"/>',
};
const GROUPS_SHOWN = Object.keys(GROUP_ICONS);
const YOUTUBE_ICONS = { // only in the dashboard, off by default
  shorts: '<rect x="6" y="2.500" width="12" height="19" rx="3"/><path d="m10.500 9 4 3-4 3z"/>',
  playables: '<rect x="2.500" y="6.500" width="19" height="11" rx="5.500"/><path d="M8 10v4M6 12h4M15 13.500v.01M17.500 10.500v.01"/>',
  sponsors: '<path d="m5 6 8.500 6L5 18z"/><path d="M18 6v12"/>',
  sponsorsAuto: '<path d="m3 6 7.500 6L3 18zM11.500 6l7.500 6-7.500 6zM21.500 6v12"/>',
};

function svg(content, viewBox = '0 0 24 24', width = 20, height = 20) {
  const el = new DOMParser().parseFromString(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}" aria-hidden="true">${content}</svg>`,
    'image/svg+xml').documentElement;
  return document.importNode(el, true);
}

function setLang(code) {
  lang = code;
  document.documentElement.lang = code;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = T(el.dataset.t);
  for (const el of document.querySelectorAll('[data-title]')) {
    el.title = T(el.dataset.title);
    el.setAttribute('aria-label', el.title);
  }
}

// Counts up to the new value. A plain change when the value is the same or motion is unwanted.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function countTo(el, value) {
  const from = el.value ?? 0;
  el.value = value;
  if (from === value || calm.matches) { el.textContent = number(value); return; }
  const start = performance.now();
  const step = (now) => {
    if (el.value !== value) return; // a newer value has taken over
    const t = Math.min(1, Math.max(0, now - start) / 600);
    el.textContent = number(Math.round(from + (value - from) * (1 - (1 - t) ** 4)));
    if (t < 1) requestAnimationFrame(step);
  };
  step(start);
}

// Transitions start only after the first state is on the screen.
const ready = () => requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));
