'use strict';
const SECTIONS = ['overview', 'protection', 'lists', 'filters', 'sites', 'general'];
const TITLES = { overview: 'navOverview', protection: 'navProtection', lists: 'navLists', filters: 'navFilters', sites: 'navSites', general: 'navGeneral' };

function el(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
const say = (text, bad = false) => { $('note').textContent = text; $('note').classList.toggle('bad', bad); };

// Runs a change with every control locked, then shows the result and redraws the page.
async function run(busyText, type, data) {
  say(busyText);
  document.querySelector('main').inert = true;
  const r = await ask(type, data);
  document.querySelector('main').inert = false;
  await render();
  say(r.ok ? T('saved') : `${T('saveFail')}: ${r.error}`, !r.ok);
  return r.ok;
}

function toggle(title, hint, checked, onchange, bad = false) {
  const input = el('input', { type: 'checkbox', checked, onchange: () => onchange(input.checked) });
  input.setAttribute('role', 'switch');
  return el('label', { className: 'row' },
    el('span', { className: 'text' }, el('b', { textContent: title }), el('small', { textContent: hint, className: bad ? 'bad' : '' })), input);
}
function removable(title, hint, onclick, bad = false) {
  const button = el('button', { className: 'icon-btn x', textContent: '×', title: T('remove'), onclick });
  button.setAttribute('aria-label', `${T('remove')}: ${title}`);
  return el('div', { className: 'row' },
    el('span', { className: 'text' }, el('b', { textContent: title }), el('small', { textContent: hint, className: bad ? 'bad' : '' })), button);
}
const date = (time, options = { day: 'numeric', month: 'long' }) => new Date(time).toLocaleDateString(lang, options);
const freshness = (l) => (l?.error ? `${T('updateFail')}: ${l.error}` : l?.updated ? T('updated', date(l.updated)) : T('builtin'));

function drawChart(days) {
  const list = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 13 + i);
    return { d, n: days[new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)] ?? 0 };
  });
  const max = Math.max(1, ...list.map((x) => x.n));
  $('bars').replaceChildren(...list.map(({ d, n }) => {
    const bar = el('div', { className: 'bar', tabIndex: 0 }, el('i'));
    bar.dataset.tip = `${date(d, { day: 'numeric', month: 'short' })}: ${number(n)}`;
    bar.setAttribute('role', 'img');
    bar.setAttribute('aria-label', bar.dataset.tip);
    bar.firstChild.style.height = n ? `max(3px, ${100 * n / max}%)` : '0';
    return bar;
  }));
  $('from').textContent = date(list[0].d, { day: 'numeric', month: 'short' });
  $('to').textContent = date(list[13].d, { day: 'numeric', month: 'short' });
}

async function render() {
  const s = await chrome.storage.local.get({ groups: {}, sites: [], subs: [], lists: {}, myFilters: '', skippedRules: 0 });
  const { value: stats } = await ask('stats');

  $('nToday').textContent = number(stats?.days[today()] ?? 0);
  $('nTotal').textContent = number(stats?.total ?? 0);
  drawChart(stats?.days ?? {});
  const rulesets = await chrome.declarativeNetRequest.getEnabledRulesets();
  const dynamic = (await chrome.declarativeNetRequest.getDynamicRules()).length;
  const fixed = await Promise.all(rulesets.map((r) => fetch(`../rules/${r}.json`).then((x) => x.json()).then((x) => x.length)));
  $('nRules').textContent = number(fixed.reduce((a, b) => a + b, dynamic));

  $('groups').replaceChildren(...['ads', 'privacy', 'cookies', 'links', 'strict'].map((g) =>
    toggle(T(g), T(g + 'Hint'), s.groups[g] ?? true, (on) => run(T('saving'), 'set', { groups: { [g]: on } }))));

  $('core').replaceChildren(...Object.keys(LIST_URLS).map((g) => el('div', { className: 'row' },
    el('span', { className: 'text' }, el('b', { textContent: LIST_NAMES[g] }),
      el('small', { textContent: freshness(s.lists[g]), className: s.lists[g]?.error ? 'bad' : '' })))));
  const known = new Set(CATALOG.map((c) => c.url));
  $('regional').replaceChildren(...CATALOG.map((c) => {
    const sub = s.subs.find((x) => x.url === c.url);
    const names = new Intl.DisplayNames(lang, { type: 'language' });
    return toggle(names.of(c.lang), sub?.on ? `${c.name} · ${freshness(sub)}` : c.name, Boolean(sub?.on),
      (on) => run(T('updating'), 'sub', { ...c, on }), Boolean(sub?.on && sub.error));
  }));
  $('custom').replaceChildren(...s.subs.filter((x) => !known.has(x.url)).map((x) =>
    removable(x.url, freshness(x), () => run(T('saving'), 'sub', { url: x.url, remove: true }), Boolean(x.error))));
  $('skipped').hidden = !s.skippedRules;
  $('skipped').textContent = T('tooMany', number(s.skippedRules));

  if (document.activeElement !== $('myFilters')) $('myFilters').value = s.myFilters;
  $('siteList').replaceChildren(...s.sites.toSorted().map((d) =>
    removable(d, T('siteOff'), () => run(T('saving'), 'set', { site: d, siteAllowed: false }))));

  const names = { _execute_action: T('keyOpen'), 'toggle-site': T('keySite'), 'pick-element': T('pick') };
  $('keys').replaceChildren(...(await chrome.commands.getAll()).map((c) => el('div', { className: 'row' },
    el('span', { className: 'text', textContent: names[c.name] ?? c.name }), el('kbd', { textContent: c.shortcut || '—' }))));
  showSection();
}

function showSection() {
  const now = SECTIONS.includes(location.hash.slice(1)) ? location.hash.slice(1) : SECTIONS[0];
  for (const id of SECTIONS) $('page-' + id).hidden = id !== now; // ids differ from the hash, so the browser does not scroll to them
  for (const a of document.querySelectorAll('nav a')) a.classList.toggle('now', a.hash === '#' + now);
  $('title').textContent = T(TITLES[now]);
}
addEventListener('hashchange', () => { say(''); showSection(); scrollTo(0, 0); });

$('update').onclick = () => run(T('updating'), 'update');
$('saveFilters').onclick = () => run(T('saving'), 'filters', { text: $('myFilters').value });
for (const [form, type, data] of [
  ['addList', 'sub', (v) => ({ url: v })],
  ['addSite', 'set', (v) => ({ site: v, siteAllowed: true })],
]) {
  $(form).onsubmit = async (e) => {
    e.preventDefault();
    const input = $(form).querySelector('input');
    if (await run(T('saving'), type, data(input.value.trim()))) input.value = '';
  };
}

$('export').onclick = async () => {
  const { enabled, sites, groups, subs, myFilters } = await chrome.storage.local.get({ enabled: true, sites: [], groups: {}, subs: [], myFilters: '' });
  const data = { app: 'AdShield', version: chrome.runtime.getManifest().version, settings: { enabled, sites, groups }, subs: subs.map(({ url, name, on }) => ({ url, name, on })), myFilters };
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
    await run(T('updating'), 'import', { data: JSON.parse(await file.text()) });
  } catch (e) {
    say(`${T('saveFail')}: ${e.message}`, true);
  }
};
$('editKeys').onclick = () => chrome.tabs.create({ url: 'chrome://extensions/shortcuts' });

(async () => {
  $('version').textContent = 'v' + chrome.runtime.getManifest().version;
  setLang(await savedLang(), render);
  await render();
})();
