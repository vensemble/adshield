'use strict';
const DEFAULTS = { enabled: true, sites: [], groups: {} };
let state = DEFAULTS, tab, host = '';
let pending = 0; // changes that are still being applied

const covers = (d) => host === d || host.endsWith('.' + d);
const tiles = GROUPS_SHOWN.map((g, i) => {
  const tile = document.createElement('button');
  tile.className = 'tile';
  tile.dataset.group = g;
  tile.style.setProperty('--i', i);
  tile.setAttribute('role', 'switch');
  const name = document.createElement('span');
  name.dataset.t = g;
  tile.append(svg(GROUP_ICONS[g], undefined, 22, 22), name);
  tile.onclick = () => save({ groups: { [g]: tile.getAttribute('aria-checked') !== 'true' } });
  return tile;
});
$('groups').append(...tiles);

function paint() {
  const { enabled, sites, groups } = state;
  const siteOn = !sites.some(covers);
  document.body.classList.toggle('off', !enabled);
  document.body.classList.toggle('paused', enabled && !siteOn);
  $('power').setAttribute('aria-pressed', enabled);
  $('status').textContent = T(!enabled ? 'statusOff' : siteOn ? 'statusOn' : 'statusSite');
  $('siteRow').hidden = !host;
  $('host').textContent = host;
  $('site').checked = siteOn;
  $('site').disabled = !enabled;
  $('siteState').textContent = T(!siteOn ? 'siteOff' : enabled ? 'siteOn' : 'sitePaused');
  for (const tile of tiles) {
    tile.setAttribute('aria-checked', groups[tile.dataset.group] ?? true);
    tile.title = T(tile.dataset.group + 'Hint');
    tile.disabled = !enabled;
  }
  $('pick').disabled = !host || !enabled || !siteOn;
}

// The menu answers at once; the service worker applies the change in the background.
async function save(change) {
  const { enabled = state.enabled, groups, site, siteAllowed } = change;
  let { sites } = state;
  if (site) {
    sites = sites.filter((d) => !covers(d));
    if (siteAllowed) sites.push(site);
  }
  state = { enabled, sites, groups: { ...state.groups, ...groups } };
  paint();
  $('note').hidden = true;
  pending++;
  const r = await ask('set', change);
  pending--;
  if (!r.ok) {
    $('note').textContent = `${T('saveFail')}: ${r.error}`;
    $('note').hidden = false;
  }
  if (pending) return;
  state = await chrome.storage.local.get(DEFAULTS);
  paint();
  $('reload').hidden = !r.ok || !host;
  $('pick').hidden = !$('reload').hidden; // the reload button takes its place
}

$('power').onclick = () => {
  const wave = document.querySelector('.wave');
  wave.classList.remove('go');
  if (!state.enabled) requestAnimationFrame(() => wave.classList.add('go'));
  save({ enabled: !state.enabled });
};
$('site').onchange = () => save({ site: host, siteAllowed: !$('site').checked });
$('reload').onclick = () => { chrome.tabs.reload(tab.id); window.close(); };
$('settings').onclick = () => { chrome.runtime.openOptionsPage(); window.close(); };
$('pick').onclick = async () => {
  const r = await ask('pick', { tabId: tab.id });
  if (r.ok) { window.close(); return; }
  $('note').textContent = r.error;
  $('note').hidden = false;
};

// ---------- Language: chosen only here, the dashboard follows ----------

const flag = (code) => {
  const el = svg(LANGS[code].flag, '0 0 24 16', 24, 16);
  el.setAttribute('class', 'flag');
  return el;
};
function showLang(code) {
  setLang(code);
  $('lang').title = `${T('language')}: ${LANGS[code].name}`;
  $('lang').setAttribute('aria-label', $('lang').title);
  $('lang').replaceChildren(flag(code));
}
// The list is built when it is first opened, so the menu itself opens faster.
$('langs').addEventListener('beforetoggle', (e) => {
  if (e.newState !== 'open') return;
  $('langs').replaceChildren(...Object.keys(LANGS).map((code) => {
    const item = document.createElement('button');
    item.setAttribute('role', 'menuitemradio');
    item.setAttribute('aria-checked', code === lang);
    item.lang = code;
    item.append(flag(code), LANGS[code].name);
    item.onclick = () => {
      $('langs').hidePopover();
      chrome.storage.local.set({ lang: code });
      showLang(code);
      chrome.contextMenus.update('pick', { title: T('pick') + '…' }, () => void chrome.runtime.lastError);
      paint();
      showNumbers();
    };
    return item;
  }));
});

async function showNumbers() {
  const [badge, { value: stats }] = await Promise.all([
    host ? chrome.action.getBadgeText({ tabId: tab.id }) : '', ask('stats', { tabId: tab?.id }),
  ]);
  countTo($('nPage'), Number(badge) || 0);
  countTo($('nToday'), stats?.days[today()] ?? 0);
  countTo($('nTotal'), stats?.total ?? 0);
}

(async () => {
  const [saved, [active]] = await Promise.all([
    chrome.storage.local.get({ ...DEFAULTS, lang: '' }), chrome.tabs.query({ active: true, currentWindow: true }),
  ]);
  tab = active;
  if (/^https?:/.test(tab?.url ?? '')) host = new URL(tab.url).hostname.replace(/^www\./, '');
  state = saved;
  showLang(pickLang(saved.lang));
  paint();
  ready();
  await showNumbers();
})();
