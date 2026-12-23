'use strict';
const groupInputs = [...document.querySelectorAll('[data-group]')];
let state, tab, host = '';

async function load() {
  state = await chrome.storage.local.get({ enabled: true, sites: [], groups: {} });
  const { enabled, sites, groups } = state;
  const siteOn = !sites.some((d) => host === d || host.endsWith('.' + d));

  document.body.classList.toggle('off', !enabled);
  $('power').setAttribute('aria-pressed', enabled);
  $('status').textContent = T(!enabled ? 'statusOff' : siteOn ? 'statusOn' : 'statusSite');
  $('siteRow').hidden = !host;
  $('host').textContent = host;
  $('site').checked = siteOn;
  $('siteState').textContent = T(!siteOn ? 'siteOff' : enabled ? 'siteOn' : 'sitePaused');
  for (const i of groupInputs) i.checked = groups[i.dataset.group] ?? true;
  for (const i of [$('site'), ...groupInputs]) i.disabled = !enabled;
  $('pick').disabled = !host || !enabled || !siteOn;

  const { value: stats } = await ask('stats', { tabId: tab?.id });
  $('nPage').textContent = number(host ? Number(await chrome.action.getBadgeText({ tabId: tab.id })) || 0 : 0);
  $('nToday').textContent = number(stats?.days[today()] ?? 0);
  $('nTotal').textContent = number(stats?.total ?? 0);
}

async function save(change) {
  document.body.inert = true;
  const r = await ask('set', change);
  document.body.inert = false;
  await load();
  $('reload').hidden = !r.ok || !host;
  $('pick').hidden = !$('reload').hidden; // the reload button takes its place
  $('note').hidden = r.ok;
  if (!r.ok) $('note').textContent = `${T('saveFail')}: ${r.error}`;
}

$('power').onclick = () => save({ enabled: !state.enabled });
$('site').onchange = () => save({ site: host, siteAllowed: !$('site').checked });
for (const i of groupInputs) i.onchange = () => save({ groups: { [i.dataset.group]: i.checked } });
$('reload').onclick = () => { chrome.tabs.reload(tab.id); window.close(); };
$('settings').onclick = () => { chrome.runtime.openOptionsPage(); window.close(); };
$('pick').onclick = async () => {
  const r = await ask('pick', { tabId: tab.id });
  if (r.ok) window.close();
  else { $('note').hidden = false; $('note').textContent = r.error; }
};

(async () => {
  [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try {
    const u = new URL(tab.url);
    if (/^https?:$/.test(u.protocol)) host = u.hostname.replace(/^www\./, '');
  } catch { /* browser page */ }
  setLang(await savedLang(), load);
  await load();
})();
