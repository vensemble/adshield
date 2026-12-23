'use strict';
// Shared by the popup and the dashboard: language, messages to the service worker, number formatting.
const $ = (id) => document.getElementById(id);
let lang = 'en';
const T = (key, value) => translate(lang, key, value);
const number = (n) => new Intl.NumberFormat(lang, n >= 100000 ? { notation: 'compact', maximumFractionDigits: 1 } : {}).format(n);
const ask = (type, data) => chrome.runtime.sendMessage({ ...data, type })
  .then((r) => r ?? { ok: false, error: 'no response' }, (e) => ({ ok: false, error: e.message }));

function setLang(code, onChange) {
  lang = code;
  document.documentElement.lang = code;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = T(el.dataset.t);
  for (const el of document.querySelectorAll('[data-title]')) {
    el.title = T(el.dataset.title);
    el.setAttribute('aria-label', el.title);
  }
  chrome.contextMenus.update('pick', { title: T('pick') + '…' }, () => void chrome.runtime.lastError);
  $('lang').title = `${T('language')}: ${LANGS[code].name}`;
  $('lang').setAttribute('aria-label', $('lang').title);
  $('lang').replaceChildren(flag(code));
  $('langs').replaceChildren(...Object.keys(LANGS).map((c) => {
    const item = document.createElement('button');
    item.setAttribute('role', 'menuitemradio');
    item.setAttribute('aria-checked', c === code);
    item.lang = c;
    item.append(flag(c), LANGS[c].name);
    item.onclick = async () => {
      $('langs').hidePopover();
      await chrome.storage.local.set({ lang: c });
      setLang(c, onChange);
      onChange();
    };
    return item;
  }));
}

function flag(code) {
  const svg = new DOMParser().parseFromString(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16">${LANGS[code].flag}</svg>`, 'image/svg+xml').documentElement;
  svg.setAttribute('class', 'flag');
  svg.setAttribute('aria-hidden', 'true');
  return svg;
}

const savedLang = async () => pickLang((await chrome.storage.local.get('lang')).lang);
const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
