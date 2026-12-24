// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
'use strict';
const SECTIONS = ['overview', 'protection', 'lists', 'settings'];

function el(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}

// Short message at the bottom of the window. Errors stay longer.
let noteTimer;
function say(text, { bad = false, stay = false } = {}) {
  clearTimeout(noteTimer);
  $('note').textContent = text;
  $('note').className = 'show' + (bad ? ' fail' : '');
  if (!stay) noteTimer = setTimeout(() => $('note').classList.remove('show'), bad ? 6000 : 1800);
}

// Controls answer at once; the page is then brought in line with what was really saved.
// While other changes are still being saved, the stored state is old: drawing it would flip a switch back.
let saving = 0;
async function run(type, data, busyText = '') {
  if (busyText) say(busyText, { stay: true });
  saving++;
  const r = await ask(type, data);
  saving--;
  if (!saving) await render();
  say(r.ok ? T('saved') : `${T('saveFail')}: ${r.error}`, { bad: !r.ok });
  return r.ok;
}

const date = (time, options = { day: 'numeric', month: 'long' }) => new Date(time).toLocaleDateString(lang, options);
const short = { day: 'numeric', month: 'short' };

function drawChart(days) {
  const list = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 13 + i);
    return { d, n: days[new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)] ?? 0 };
  });
  const max = Math.max(1, ...list.map((x) => x.n));
  if (!$('bars').children.length) {
    $('bars').append(...list.map((_, i) => {
      const bar = el('div', { className: 'bar', tabIndex: 0 }, el('i'));
      bar.style.setProperty('--i', i);
      bar.setAttribute('role', 'img');
      return bar;
    }));
  }
  list.forEach(({ d, n }, i) => {
    const bar = $('bars').children[i];
    bar.dataset.tip = `${date(d, short)}: ${number(n)}`;
    bar.setAttribute('aria-label', bar.dataset.tip);
    bar.firstChild.style.height = n ? `max(3px, ${100 * n / max}%)` : '0';
  });
  $('from').textContent = date(list[0].d, short);
  $('to').textContent = date(list[13].d, short);
}

// ---------- Parts that are built once and then only updated ----------

const switches = [...GROUPS_SHOWN, 'shorts'].map((g) => {
  const input = el('input', { type: 'checkbox', onchange: () => run('set', { groups: { [g]: input.checked } }) });
  input.setAttribute('role', 'switch');
  const title = el('b'), hint = el('small');
  $('groups').append(el('label', { className: 'row' },
    el('span', { className: 'badge' }, svg(GROUP_ICONS[g] ?? SHORTS_ICON)), el('span', { className: 'text' }, title, hint), input));
  return { g, input, title, hint };
});

const chips = CATALOG.map((list) => {
  const chip = el('button', { className: 'chip' });
  chip.onclick = async () => {
    const on = chip.getAttribute('aria-pressed') !== 'true';
    chip.setAttribute('aria-pressed', on);
    chip.classList.add('wait');
    await run('sub', { ...list, on }, on ? T('updating') : '');
    chip.classList.remove('wait');
  };
  $('regional').append(chip);
  return { list, chip };
});

// Rows with a remove button. Existing rows stay in place, so only new ones appear with an animation.
function fillRows(box, items) {
  const old = new Map([...box.children].map((row) => [row.dataset.key, row]));
  box.replaceChildren(...items.map(({ key, hint, bad, remove }) => {
    let row = old.get(key);
    if (!row) {
      row = el('div', { className: 'row' }, el('span', { className: 'text' }, el('b', { textContent: key }), el('small')),
        el('button', { className: 'icon-btn' }, svg('<path d="M6 6l12 12M18 6 6 18"/>', undefined, 16, 16)));
      row.dataset.key = key;
      row.lastChild.onclick = remove;
    } else row.style.animation = 'none';
    const small = row.querySelector('small');
    small.textContent = hint ?? '';
    small.hidden = !hint;
    small.className = bad ? 'bad' : '';
    row.lastChild.title = T('remove');
    row.lastChild.setAttribute('aria-label', `${T('remove')}: ${key}`);
    return row;
  }));
}

// The bundled files are large: they are counted once per version, and only those in use.
async function countRules() {
  const { version } = chrome.runtime.getManifest();
  const [enabled, { listRules, bundled }] = await Promise.all([
    chrome.declarativeNetRequest.getEnabledRulesets(), chrome.storage.local.get({ listRules: 0, bundled: {} }),
  ]);
  const rulesets = enabled.filter((r) => r !== 'off'); // blocks nothing: it is the switch of the whole protection
  const known = bundled.version === version ? bundled : { version };
  const missing = rulesets.filter((r) => !(r in known));
  for (const r of missing) known[r] = (await fetch(`../rules/${r}.json`).then((x) => x.json())).length;
  if (missing.length) await chrome.storage.local.set({ bundled: known });
  return rulesets.reduce((sum, r) => sum + known[r], listRules);
}

// ---------- Filters that will not work ----------

const MAX_SHOWN = 20;
const validCss = (selector) => {
  try { document.createDocumentFragment().querySelector(selector); return true; } catch { return false; }
};
function validSelector(line) {
  const m = SEPARATOR.exec(line);
  if (!m || /[/$|]/.test(line.slice(0, m.index))) return true; // not a hiding rule
  const selector = compileSelector(line.slice(m.index + m[0].length).trim()
    .replaceAll(':-abp-has(', ':has(').replaceAll(':-abp-contains(', ':has-text(').replace(/:remove\(\)$/, ''));
  if (selector[0] !== '{') return validCss(selector.replace(/\{[^{}]*\}$/, ''));
  return JSON.parse(selector).steps.every(([name, value]) => (name !== 'css' && name !== 'is')
    || validCss(/^\s*[>+~]/.test(value) ? `:scope ${value}` : value));
}
let checkedText = '', checkTimer;
async function checkFilters() {
  const text = $('myFilters').value;
  if (text === checkedText) return;
  checkedText = text;
  const { rejected } = await convertLists([text]);
  if (text !== $('myFilters').value) return; // changed in the meantime
  const bad = [];
  let start = 0;
  for (const [i, raw] of text.split('\n').entries()) {
    const line = raw.trim();
    if (line && (rejected.has(line) || (!/^(?:!|\[|#(?:\s|$))/.test(line) && !validSelector(line)))) bad.push({ n: i + 1, line, start, end: start + raw.length });
    start += raw.length + 1;
  }
  const [title, list] = $('badLines').children;
  $('badLines').hidden = !bad.length;
  title.textContent = T('badLines', number(bad.length));
  list.replaceChildren(...bad.slice(0, MAX_SHOWN).map((b) => el('button', {
    textContent: `${b.n}: ${b.line}`,
    onclick: () => { $('myFilters').focus(); $('myFilters').setSelectionRange(b.start, b.end); },
  })));
}
$('myFilters').oninput = () => {
  clearTimeout(checkTimer);
  checkTimer = setTimeout(checkFilters, 400);
};

async function render() {
  const [s, { value: stats }] = await Promise.all([
    chrome.storage.local.get({ groups: {}, sites: [], subs: [], lists: {}, myFilters: '', skippedRules: 0 }), ask('stats'),
  ]);
  if (saving) return; // a newer change will draw the page
  countTo($('nToday'), stats?.days[today()] ?? 0);
  countTo($('nTotal'), stats?.total ?? 0);
  drawChart(stats?.days ?? {});

  for (const { g, input, title, hint } of switches) {
    title.textContent = T(g);
    hint.textContent = T(g + 'Hint');
    input.checked = s.groups[g] ?? g !== 'shorts';
  }
  const core = Object.keys(LIST_URLS).map((g) => s.lists[g]);
  const failed = core.find((l) => l?.error);
  const oldest = Math.min(...core.map((l) => l?.updated ?? 0));
  const age = failed ? `${T('updateFail')}: ${failed.error}` : oldest ? T('updated', date(oldest)) : T('builtin');
  $('fresh').className = failed ? 'bad' : '';
  $('fresh').textContent = age;
  countRules().then((n) => { $('fresh').textContent = `${age} · ${T('rulesActive')}: ${number(n)}`; }, () => {});

  const names = new Intl.DisplayNames(lang, { type: 'language' });
  for (const { list, chip } of chips) {
    const sub = s.subs.find((x) => x.url === list.url);
    chip.textContent = names.of(list.lang);
    chip.setAttribute('aria-pressed', Boolean(sub?.on));
    chip.classList.toggle('failed', Boolean(sub?.on && sub.error));
    chip.title = sub?.error ? `${T('updateFail')}: ${sub.error}` : sub?.updated ? `${list.name} · ${T('updated', date(sub.updated))}` : list.name;
  }
  const custom = s.subs.filter((x) => !CATALOG.some((c) => c.url === x.url));
  $('customCount').textContent = custom.length || '';
  fillRows($('custom'), custom.map((x) => ({
    key: x.url, bad: Boolean(x.error), hint: x.error ? `${T('updateFail')}: ${x.error}` : x.updated ? T('updated', date(x.updated)) : '',
    remove: () => run('sub', { url: x.url, remove: true }),
  })));
  $('skipped').hidden = !s.skippedRules;
  $('skipped').textContent = T('tooMany', number(s.skippedRules));

  $('filterCount').textContent = s.myFilters.split('\n').filter((l) => l.trim() && l[0] !== '!').length || '';
  if (document.activeElement !== $('myFilters')) $('myFilters').value = s.myFilters;
  checkFilters();
  fillRows($('siteList'), s.sites.toSorted().map((d) => ({ key: d, remove: () => run('set', { site: d, siteAllowed: false }) })));

  const keyNames = { _execute_action: T('keyOpen'), 'toggle-site': T('keySite'), 'pick-element': T('pick') };
  $('keys').replaceChildren(...(await chrome.commands.getAll()).map((c) => el('div', { className: 'row' },
    el('span', { className: 'text', textContent: keyNames[c.name] ?? c.name }),
    el('button', { textContent: c.shortcut || '—', title: T('change'), onclick: () => chrome.tabs.create({ url: 'chrome://extensions/shortcuts' }) }))));
}

function showSection() {
  const wanted = location.hash.slice(1);
  const now = SECTIONS.includes(wanted) ? wanted : SECTIONS[0];
  for (const id of SECTIONS) $('page-' + id).hidden = id !== now; // ids differ from the hash, so the browser does not scroll to them
  for (const a of document.querySelectorAll('nav a')) {
    const current = a.hash === '#' + now;
    a.classList.toggle('now', current);
    if (current) {
      a.setAttribute('aria-current', 'page');
      $('pill').style.width = `${a.offsetWidth}px`;
      $('pill').style.transform = `translateX(${a.offsetLeft}px)`;
    } else a.removeAttribute('aria-current');
  }
}
addEventListener('hashchange', () => { showSection(); scrollTo(0, 0); });
addEventListener('resize', showSection);

$('update').onclick = async () => {
  $('update').disabled = true;
  await run('update', {}, T('updating'));
  $('update').disabled = false;
};
$('saveFilters').onclick = () => { $('myFilters').blur(); run('filters', { text: $('myFilters').value }, T('saving')); };
for (const [form, type, data] of [
  ['addList', 'sub', (v) => ({ url: v })],
  ['addSite', 'set', (v) => ({ site: v, siteAllowed: true })],
]) {
  $(form).onsubmit = async (e) => {
    e.preventDefault();
    const input = $(form).querySelector('input');
    if (await run(type, data(input.value.trim()), T('saving'))) input.value = '';
  };
}

$('export').onclick = async () => {
  const { enabled, pausedUntil, sites, groups, subs, myFilters } = await chrome.storage.local.get({ enabled: true, pausedUntil: 0, sites: [], groups: {}, subs: [], myFilters: '' });
  const data = { app: 'AdShield', version: chrome.runtime.getManifest().version, settings: { enabled: enabled || pausedUntil > 0, sites, groups }, subs: subs.map(({ url, name, on }) => ({ url, name, on })), myFilters };
  const href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  el('a', { href, download: `adshield-backup-${today()}.json` }).click();
  URL.revokeObjectURL(href);
};
$('import').onclick = () => $('file').click();
$('file').onchange = async () => {
  const [file] = $('file').files;
  $('file').value = '';
  if (!file) return;
  try {
    await run('import', { data: JSON.parse(await file.text()) }, T('updating'));
  } catch (e) {
    say(`${T('saveFail')}: ${e.message}`, { bad: true });
  }
};

// An open dashboard follows the menu: its switches and the language.
chrome.storage.onChanged.addListener((changes) => {
  if ((changes.groups || changes.sites) && !saving) render();
  if (!changes.lang) return;
  setLang(pickLang(changes.lang.newValue));
  checkedText = ''; // its message is translated as well
  showSection();
  render();
});

(async () => {
  $('version').textContent = 'v' + chrome.runtime.getManifest().version;
  setLang(pickLang((await chrome.storage.local.get('lang')).lang));
  showSection();
  ready();
  await render();
})();
