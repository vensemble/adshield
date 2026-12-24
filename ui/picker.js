// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
// Element picker: point at anything on the page, click it, and it stays hidden on this site.
(async () => {
  if (globalThis.adshieldClosePicker) { globalThis.adshieldClosePicker(); return; }
  globalThis.adshieldClosePicker = () => {}; // guards against a second start while loading

  const { lang: saved } = await chrome.storage.local.get('lang');
  const lang = pickLang(saved);
  const T = (key, value) => translate(lang, key, value);

  const host = document.createElement('div');
  host.style.cssText = 'all:initial!important;position:fixed!important;inset:0!important;z-index:2147483647!important;display:block!important';
  const shadow = host.attachShadow({ mode: 'closed' });
  const sheet = new CSSStyleSheet(); // works even where the page forbids inline styles
  sheet.replaceSync(`
    * { box-sizing: border-box; }
    .layer { position: fixed; inset: 0; cursor: crosshair; }
    .box { position: fixed; border: 2px solid #2dbfae; border-radius: 4px; background: #2dbfae33; pointer-events: none; transition: left .1s, top .1s, width .1s, height .1s, opacity .22s, transform .22s; }
    .box.gone { opacity: 0; transform: scale(.9); background: #2dbfae; }
    .panel { position: fixed; right: 20px; bottom: 20px; width: 340px; padding: 16px; border-radius: 16px; background: #14201f; color: #e9f1f0;
      font: 14px/1.4 "Segoe UI", system-ui, sans-serif; box-shadow: 0 18px 50px #000a;
      animation: enter .28s cubic-bezier(.2, .9, .3, 1.2); transition: opacity .2s, transform .2s; }
    .panel.gone { opacity: 0; transform: translateY(16px); }
    @keyframes enter { from { opacity: 0; transform: translateY(24px); } }
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
    .title { font-weight: 600; margin-bottom: 10px; }
    code { display: block; padding: 8px 10px; border-radius: 9px; background: #0b1413; color: #9fe8dd; font: 12px/1.4 Consolas, monospace; overflow-wrap: anywhere; max-height: 84px; overflow: auto; }
    .info { margin: 8px 0 12px; color: #9aaba8; font-size: 12px; }
    .row { display: flex; gap: 8px; margin-top: 8px; }
    button { flex: 1; padding: 9px; border: 0; border-radius: 10px; background: #273432; color: inherit; font: inherit; cursor: pointer; transition: filter .15s, transform .1s; }
    button:active { transform: scale(.97); }
    button:hover:enabled { filter: brightness(1.2); }
    button:disabled { opacity: .4; cursor: default; }
    button:focus-visible { outline: 2px solid #7fe3d6; }
    .main { background: #2dbfae; color: #06211d; font-weight: 600; }
  `);
  shadow.adoptedStyleSheets = [sheet];

  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const layer = make('div', 'layer');
  const box = make('div', 'box');
  const panel = make('div', 'panel');
  const code = make('code', '');
  const info = make('div', 'info');
  const button = (key, cls, onclick) => Object.assign(make('button', cls, T(key)), { onclick });
  const wider = button('pickWider', '', () => step(1));
  const narrower = button('pickNarrower', '', () => step(-1));
  const block = button('pickBlock', 'main', save);
  const cancel = button('pickCancel', '', close);
  const row = (...items) => { const r = make('div', 'row'); r.append(...items); return r; };
  panel.append(make('div', 'title', T('pickTitle')), code, info, row(wider, narrower), row(cancel, block));
  box.hidden = code.hidden = true;
  shadow.append(layer, box, panel);

  let chain = []; // the clicked element and its parents
  let at = 0;
  let selector = '';

  // Names with long numbers or hashes change on every visit and cannot be relied on.
  const stable = (name) => name && name.length < 50 && !/\d{4,}|(?=[a-z]*\d)[a-z0-9]{8,}/i.test(name);

  function selectorFor(el) {
    if (stable(el.id) && document.querySelectorAll('#' + CSS.escape(el.id)).length === 1) return '#' + CSS.escape(el.id);
    const tag = el.localName;
    const classes = [...el.classList].filter(stable).slice(0, 3).map((c) => '.' + CSS.escape(c)).join('');
    if (classes) return tag + classes;
    const parent = el.parentElement;
    if (!parent || el === document.body) return tag;
    const same = [...parent.children].filter((e) => e.localName === tag);
    const place = same.length > 1 ? `:nth-of-type(${same.indexOf(el) + 1})` : '';
    return `${selectorFor(parent)} > ${CSS.escape(tag)}${place}`;
  }

  function outline(el) {
    const r = el.getBoundingClientRect();
    box.hidden = false;
    box.style.cssText = `left:${r.left - 2}px;top:${r.top - 2}px;width:${r.width + 4}px;height:${r.height + 4}px`;
  }
  const under = (e) => document.elementsFromPoint(e.clientX, e.clientY)
    .find((el) => el !== host && el !== document.documentElement && el !== document.body);

  function show() {
    const el = chain[at];
    wider.disabled = at >= chain.length - 1;
    narrower.disabled = at === 0;
    block.disabled = !el;
    if (!el) return;
    selector = selectorFor(el);
    code.hidden = false;
    code.textContent = selector;
    info.textContent = T('pickMatches', document.querySelectorAll(selector).length);
    outline(el);
  }
  function step(d) { at = Math.min(chain.length - 1, Math.max(0, at + d)); show(); }

  layer.onmousemove = (e) => { const el = under(e); if (el && !chain.length) outline(el); };
  layer.onclick = (e) => {
    e.preventDefault();
    chain = [];
    for (let el = under(e); el && el !== document.body; el = el.parentElement) chain.push(el);
    at = 0;
    show();
  };

  async function save() {
    block.disabled = true;
    let r;
    try { r = await chrome.runtime.sendMessage({ type: 'addFilter', selector }); } catch (e) { r = { error: e.message }; }
    if (r?.ok) { host.style.pointerEvents = 'none'; box.classList.add('gone'); panel.classList.add('gone'); setTimeout(close, 260); }
    else info.textContent = `${T('saveFail')}: ${r?.error ?? 'no response'}`;
  }
  function onKey(e) {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    e.stopPropagation();
    close();
  }
  function close() {
    removeEventListener('keydown', onKey, true);
    removeEventListener('scroll', onScroll, true);
    host.remove();
    delete globalThis.adshieldClosePicker;
  }
  const onScroll = () => { if (chain[at]) outline(chain[at]); };

  globalThis.adshieldClosePicker = close;
  addEventListener('keydown', onKey, true);
  addEventListener('scroll', onScroll, true);
  document.documentElement.append(host);
  show();
})();
