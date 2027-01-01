// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
'use strict';
importScripts('lists.js', 'early.js', 'unpack.js', 'procedural.js', 'scriptlets/sites.js', 'guard.js', 'ui/i18n.js');

const BASE = Object.keys(LIST_URLS); // built-in lists: ads, privacy, cookies, annoyances
const GROUPS = [...BASE, 'subs', 'mine']; // plus subscribed lists and the user's own filters
const STATIC_ONLY = ['strict', 'links']; // rulesets that never need downloading
const YOUTUBE = ['*://*.youtube.com/*', '*://*.youtube-nocookie.com/*'];
const YOUTUBE_PARTS = ['shorts', 'playables']; // parts of YouTube that can be hidden, each with a style of the same name
const DEFAULTS = {
  enabled: true,
  sites: [],
  groups: { ads: true, privacy: true, cookies: true, annoyances: true, strict: true, links: true, shorts: false, playables: false, sponsors: false, sponsorsAuto: false },
  pausedUntil: 0, // time when a temporary pause ends
};
const BADGE_COLOR = '#0f766e';
const SITE_RULE = 1; // rule id for excluded sites
const OLD_OFF_RULE = 2; // from earlier versions: now the ruleset "off" allows everything while protection is off
const OFF_RULESET = 'off';
const FIRST_LIST_RULE = 10;

let settingsPromise;
function getSettings() {
  settingsPromise ??= chrome.storage.local.get(DEFAULTS)
    .then((s) => ({ ...s, groups: { ...DEFAULTS.groups, ...s.groups } }));
  return settingsPromise;
}

// Every change runs strictly one after another, so quick clicks cannot overwrite each other.
let queue = Promise.resolve();
function serial(task) {
  const run = queue.then(task);
  queue = run.catch((e) => console.error('AdShield:', e));
  return run;
}

// ---------- Cosmetic data ----------

// Data is stored in small pieces so that a page only reads what it needs:
// core - shared data, index_GROUP - selectors by token, popups_GROUP - ad domains for new tabs,
// spec_N - rules and exceptions (x) for individual sites. Everything is kept apart by group,
// so a change in the user's filters does not touch the large lists.
const LAYOUT = 10; // bump when the layout changes: the data is then rebuilt automatically
const SHARDS = 256;
const SPEC_KEYS = Array.from({ length: SHARDS }, (_, i) => 'spec_' + i);

function hash(key) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0;
  return h >>> 0;
}
const shardOf = (key) => SPEC_KEYS[hash(key) % SHARDS];

// The index has one line per token: 'token' (is its own selector) or 'token\tselector\tselector'.
const writeLine = (t, s) => (s.length === 1 && s[0] === t ? t : [t, ...s.map((x) => x.replaceAll('\t', ' '))].join('\t'));
const readLine = (line) => {
  const [t, ...s] = line.split('\t');
  return [t, s.length ? s : [t]];
};

// Writes the data of the given groups into out.
function pack(cosmetic, out, groups) {
  const site = (host) => (out[shardOf(host)][host] ??= {});
  const usual = new Set(EARLY.trim().split(/\s+/));
  if (groups.includes('mine')) out.core.unhide = cosmetic.mine?.globalExcept ?? [];
  for (const g of groups) {
    const { index = {}, always = [], specific = {}, except = {}, noHide = [], noGeneric = [], popups = [], popupRules = [] } = cosmetic[g] ?? {};
    const entries = Object.entries(index);
    // Most ads stand in boxes with the same few names (see early.js): their selectors are sent before the page is
    // looked through. The same goes for selectors with an attribute, because content.js does not report attributes.
    const early = entries.flatMap(([t, s]) => (t[0] === '[' || usual.has(t) ? s : []));
    out.core[g] = {
      always: [...new Set([...always, ...early])], noHide, noGeneric,
      partial: entries.filter(([t]) => t[0] === '~').map(([t, s]) => [t.slice(1), s]),
    };
    const buckets = Array.from({ length: BUCKETS }, () => []);
    for (const [t, s] of entries) {
      if (t[0] === '~' || t[0] === '[' || usual.has(t)) continue;
      buckets[hash(t) % BUCKETS].push(writeLine(t, s));
    }
    out['index_' + g] = buckets.map((lines) => lines.join('\n'));
    out['popups_' + g] = popups.length ? `\n${popups.join('\n')}\n` : ''; // one text: no time is spent on building a set
    out['tabs_' + g] = popupRules;
    for (const [host, list] of Object.entries(specific)) site(host)[g] = list;
    for (const [host, list] of Object.entries(except)) (site(host).x ??= {})[g] = list;
  }
  return out;
}

let corePromise, indexPromise, popupsPromise, tabRulesPromise;
const shards = new Map();
function forgetData() {
  corePromise = indexPromise = popupsPromise = tabRulesPromise = undefined;
  shards.clear();
  forgetHot();
}

// The lists shipped with the extension are used until fresh ones have been downloaded, a few seconds after the installation.
// They are read together on the first start, so each file is unpacked once and kept for a moment.
const packed = new Map(); // name of a file -> promise of its text
function readPacked(name) {
  if (!packed.has(name)) {
    const forget = () => packed.delete(name);
    const text = fetch(chrome.runtime.getURL(`data/${name}.lzma`)).then((r) => r.arrayBuffer()).then(unpack);
    packed.set(name, text);
    text.then(() => setTimeout(forget, 10000), forget);
  }
  return packed.get(name);
}
// The files are made by tools/build_lists.py. domains: names needed by several lists are kept once, one line for each
// combination of users and ending: "ap com ...". a - blocked by "ads", p - blocked by "privacy", u and v - pop-up tabs of the two.
// A capital letter starts a name and tells how much of the previous one it repeats (A - nothing, B - one letter):
// "AadsDhop" stands for "ads" and "adshop".
function unfoldNames(text) {
  let last = '';
  return text.split(/(?=[A-Z])/).map((x) => (last = last.slice(0, x.charCodeAt(0) - 65) + x.slice(1)));
}
async function readDomains(user) {
  return (await readPacked('domains')).split('\n').flatMap((line) => {
    const [users, end, names] = line.split(' ');
    return users.includes(user) ? unfoldNames(names).map((n) => `${n}.${end}`) : [];
  });
}
// rules: one part for each list, one line for all rules that differ only in the address: 'rule\taddress address'.
const DOMAIN_KEYS = ['requestDomains', 'excludedRequestDomains', 'initiatorDomains', 'excludedInitiatorDomains'];
async function readBundled(group) {
  const part = (await readPacked('rules')).split('\n\n')[BASE.indexOf(group)];
  const rules = part.split('\n').flatMap((line) => {
    const [text, filters] = line.split('\t');
    const rule = JSON.parse(text);
    for (const k of DOMAIN_KEYS) if (k in rule.condition) rule.condition[k] = rule.condition[k].split(' ');
    return filters === undefined ? [rule] : filters.split(' ').map((urlFilter) => ({ ...rule, condition: { ...rule.condition, urlFilter } }));
  });
  const whole = rules.find((r) => r.condition.requestDomains?.[0] === '*'); // stands for the list of domains
  if (whole) whole.condition.requestDomains = await readDomains(group[0]);
  return rules;
}
// cosmetic: selectors used by the same sites, in one text, and these sites, in another one. The parts stand in the same order.
function unfoldSites({ selectors, sites }) {
  const map = {}, lists = selectors.split('\n\n');
  if (sites) sites.split('\n').forEach((hosts, i) => {
    for (const h of hosts.split(' ')) (map[h] ??= []).push(...lists[i].split('\n'));
  });
  return map;
}
async function readBundledCosmetic() {
  const data = JSON.parse(await readPacked('cosmetic'));
  for (const c of Object.values(data)) {
    c.index = Object.fromEntries(c.index.split('\n').filter(Boolean).map(readLine));
    c.specific = unfoldSites(c.specific);
    c.except = unfoldSites(c.except);
    c.popups = [];
  }
  [data.ads.popups, data.privacy.popups] = await Promise.all([readDomains('u'), readDomains('v')]);
  return data;
}

// A list of 170,000 domains is saved and read much faster as one text.
const packRules = (rules) => rules.map((r) => (r.condition.requestDomains?.length > 1000
  ? { ...r, condition: { ...r.condition, requestDomains: r.condition.requestDomains.join('\n') } } : r));
const unpackRules = (rules) => rules.map((r) => (typeof r.condition.requestDomains === 'string'
  ? { ...r, condition: { ...r.condition, requestDomains: r.condition.requestDomains.split('\n') } } : r));

// Lays out all data again. fresh = groups that have just been converted.
async function rebuildData(fresh = {}, sources = {}) {
  const stored = await chrome.storage.local.get(GROUPS.map((g) => 'cos_' + g));
  const cosmetic = Object.fromEntries(GROUPS.map((g) => [g, fresh[g] ?? stored['cos_' + g]]));
  if (BASE.some((g) => !cosmetic[g])) {
    // Not downloaded yet: use the lists shipped with the extension.
    const bundled = await readBundledCosmetic();
    for (const g of BASE) cosmetic[g] ??= bundled[g];
  }
  const empty = { core: { layout: LAYOUT } };
  for (const k of SPEC_KEYS) empty[k] = {};
  const data = pack(cosmetic, empty, GROUPS);
  await chrome.storage.local.set({ ...data, ...sources });
  await chrome.storage.local.remove(['index', 'popups', ...BASE.map((g) => 'cos_' + g)]); // from earlier versions
  forgetData();
  return data.core;
}

// Reads or writes many pieces a few at a time, so that open pages get their answers in between.
async function inParts(names, task) {
  const all = {};
  for (let i = 0; i < names.length; i += 24) {
    Object.assign(all, await task(names.slice(i, i + 24)));
    await breathe();
  }
  return all;
}

// Replaces the data of some groups. For the small ones (before is known) only the pieces with their sites are
// read and written. The sources are saved in the same step, so both always match.
async function updateData(before, after, sources) {
  const groups = Object.keys(after);
  const { core } = await chrome.storage.local.get('core');
  if (core?.layout !== LAYOUT) return rebuildData(after, sources);
  const hostsOf = (c) => [...Object.keys(c?.specific ?? {}), ...Object.keys(c?.except ?? {})];
  const big = groups.some((g) => BASE.includes(g));
  let old = new Set(groups.flatMap((g) => hostsOf(before[g])));
  const names = big ? SPEC_KEYS : [...new Set([...old, ...groups.flatMap((g) => hostsOf(after[g]))].map(shardOf))];
  const pieces = await inParts(names, (part) => chrome.storage.local.get(part));
  for (const n of names) pieces[n] ??= {};
  if (big) old = new Set(names.flatMap((n) => Object.keys(pieces[n])));
  for (const host of old) {
    const site = pieces[shardOf(host)][host];
    if (!site) continue;
    for (const g of groups) {
      delete site[g];
      if (site.x) delete site.x[g];
    }
    if (site.x && !Object.keys(site.x).length) delete site.x;
    if (!Object.keys(site).length) delete pieces[shardOf(host)][host];
  }
  const data = { ...pack(after, { core, ...pieces }, groups), ...sources };
  if (big) {
    // Too much for one step. The status of the lists comes last: an interrupted update is simply repeated.
    const last = ['core', 'lists', 'applied'];
    await inParts(Object.keys(data).filter((k) => !last.includes(k)), (part) => chrome.storage.local.set(Object.fromEntries(part.map((k) => [k, data[k]]))));
    await chrome.storage.local.set(Object.fromEntries(last.filter((k) => k in data).map((k) => [k, data[k]])));
  } else await chrome.storage.local.set(data);
  forgetData();
}

async function readCore() {
  let { core } = await chrome.storage.local.get('core');
  if (core?.layout !== LAYOUT) core = await rebuildData();
  for (const g of GROUPS) {
    core[g].noHide = new Set(core[g].noHide);
    core[g].noGeneric = new Set(core[g].noGeneric);
  }
  return core;
}
function loadCore() {
  if (!corePromise) {
    const own = readCore().catch((e) => { if (corePromise === own) corePromise = undefined; throw e; });
    corePromise = own;
  }
  return corePromise;
}

// The index is large, but a page needs only a few of its lines: a bucket is parsed when it is first used.
const BUCKETS = 128;
class Index {
  constructor(buckets) {
    this.buckets = buckets;
    this.maps = [];
  }
  get(token) {
    const n = hash(token) % BUCKETS;
    let map = this.maps[n];
    if (!map) {
      map = this.maps[n] = new Map();
      for (const line of this.buckets[n].split('\n')) {
        const i = line.indexOf('\t');
        map.set(i < 0 ? line : line.slice(0, i), line);
      }
      this.buckets[n] = ''; // no longer needed
    }
    return map.get(token);
  }
}

async function readIndex() {
  await loadCore(); // makes sure the data has been laid out
  const stored = await chrome.storage.local.get(GROUPS.map((g) => 'index_' + g));
  return Object.fromEntries(GROUPS.map((g) => [g, new Index(stored['index_' + g])]));
}
function loadIndex() {
  indexPromise ??= readIndex().catch((e) => { indexPromise = undefined; throw e; });
  return indexPromise;
}

function loadPopups() {
  popupsPromise ??= loadCore().then(() => chrome.storage.local.get(GROUPS.map((g) => 'popups_' + g))).then((s) => Object.values(s).filter(Boolean))
    .catch((e) => { popupsPromise = undefined; throw e; });
  return popupsPromise;
}

// Rules for pop-up tabs that look at more than the domain, see notePopup() in lists.js and guard.js.
function loadTabRules() {
  tabRulesPromise ??= loadCore().then(() => chrome.storage.local.get(GROUPS.map((g) => 'tabs_' + g))).then((s) => readTabRules(Object.values(s).flat()))
    .catch((e) => { tabRulesPromise = undefined; throw e; });
  return tabRulesPromise;
}

async function isAdHost(host) {
  const lists = await loadPopups();
  return hostKeys(host).some((k) => lists.some((text) => text.includes(`\n${k}\n`)));
}

async function loadSpecific(keys) {
  const names = [...new Set(keys.map(shardOf))];
  const missing = names.filter((n) => !shards.has(n));
  if (missing.length) {
    // Promises are kept, so a page never repeats a read that is already under way.
    const read = chrome.storage.local.get(missing);
    for (const n of missing) {
      const own = read.then((s) => s[n] ?? {});
      own.catch(() => { if (shards.get(n) === own) shards.delete(n); });
      shards.set(n, own);
    }
  }
  const data = Object.fromEntries(await Promise.all(names.map(async (n) => [n, await shards.get(n)])));
  return keys.map((k) => data[shardOf(k)][k]).filter(Boolean);
}

// Selectors that were useful on recently opened sites. On the next page of the same site they are
// inserted at once, before the page is scanned. Kept only in memory, until the browser is closed.
const HOT_SITES = 150;
const HOT_SELECTORS = 300;
let hotPromise;
function loadHot() {
  hotPromise ??= chrome.storage.session.get({ hot: {} }).then((s) => new Map(Object.entries(s.hot)), () => new Map());
  return hotPromise;
}
function forgetHot() {
  hotPromise = Promise.resolve(new Map());
  chrome.storage.session.remove('hot').catch(() => {});
}
function remember(hot, host, selectors) {
  const known = new Set(hot.get(host));
  const before = known.size;
  for (const s of selectors) if (known.size < HOT_SELECTORS) known.add(s);
  if (known.size === before) return;
  hot.delete(host); // move to the end: the oldest sites are dropped first
  hot.set(host, [...known]);
  if (hot.size > HOT_SITES) hot.delete(hot.keys().next().value);
  later(async () => chrome.storage.session.set({ hot: Object.fromEntries(await loadHot()) }));
}

// Called when a navigation starts: by the time the server answers, everything is already in memory.
async function prepare(url) {
  if (!/^https?:/.test(url)) return;
  startFix(hostOf(url)); // first and without waiting: the page may start any moment
  loadHot();
  const [{ enabled, sites }] = await Promise.all([getSettings(), loadCore()]);
  const host = hostOf(url);
  if (!enabled || isAllowed(host, sites)) return;
  await loadSpecific(hostKeys(host));
  await loadIndex();
}

// a.b.co.uk -> the domain itself, every parent and "b.*" forms
function hostKeys(host) {
  const parts = host.split('.');
  const keys = [];
  for (let i = 0; i < parts.length; i++) {
    const suffix = parts.slice(i);
    keys.push(suffix.join('.'));
    if (suffix.length > 1) keys.push(suffix.slice(0, -1).join('.') + '.*');
    if (suffix.length > 2) keys.push(suffix.slice(0, -2).join('.') + '.*');
  }
  return keys;
}
const isAllowed = (host, sites) => sites.length > 0 && hostKeys(host).some((k) => sites.includes(k));

function hostOf(url) {
  try { return new URL(url).hostname; } catch { return ''; }
}

// '@a.b.com' -> '@a.b.com', '@b.com': a rule may be written for the parent domain.
function expandToken(token) {
  if (token[0] !== '@') return [token];
  const parts = token.slice(1).split('.');
  return parts.slice(0, -1).map((_, i) => '@' + parts.slice(i).join('.'));
}

// tokens === null: first request of a page. Otherwise: new tokens found on it.
async function selectorsFor(host, groups, tokens) {
  const core = await loadCore();
  const keys = hostKeys(host);
  const active = GROUPS.filter((g) => groups[g] ?? true);
  if (GROUPS.some((g) => keys.some((k) => core[g].noHide.has(k)))) return { selectors: [], generic: false };

  const generic = !GROUPS.some((g) => keys.some((k) => core[g].noGeneric.has(k)));
  const own = await loadSpecific(keys);
  const found = new Set();
  const addAll = (list) => list?.forEach((s) => found.add(s));
  if (!tokens) {
    if (generic) for (const g of active) addAll(core[g].always);
    for (const site of own) for (const g of active) addAll(site[g]);
  } else if (generic) {
    const index = await loadIndex();
    const wanted = tokens.flatMap(expandToken);
    const names = tokens.filter((t) => t[0] === '.' || t[0] === '#').join('\n');
    for (const g of active) {
      for (const t of wanted) {
        const line = index[g].get(t);
        if (line) addAll(readLine(line)[1]);
      }
      for (const [part, list] of core[g].partial) if (names.includes(part)) addAll(list);
    }
  }
  if (found.size) {
    for (const site of own) for (const list of Object.values(site.x ?? {})) list.forEach((s) => found.delete(s));
    core.unhide.forEach((s) => found.delete(s));
  }
  return { selectors: [...found], generic };
}

// Plain names can share one rule. All others get a rule of their own: an error in one does not break the others.
const PLAIN = /^[.#][a-z_][\w-]*$/i;
function hidingCss(selectors) {
  const plain = [], rest = [];
  for (const s of selectors) (PLAIN.test(s) ? plain : rest).push(s);
  // A filter may bring its own style.
  const css = rest.map((s) => (s.endsWith('}') ? s : s + '{display:none!important}'));
  if (plain.length) css.push(plain.join() + '{display:none!important}');
  return css.join('\n');
}
function insertHidingCss(sender, selectors) {
  chrome.scripting.insertCSS({
    target: { tabId: sender.tab.id, documentIds: [sender.documentId] },
    css: hidingCss(selectors),
    origin: 'USER',
  }).catch(() => {}); // the tab may already be closed
}

const sentEarly = new Map(); // documentId -> remembered selectors already inserted there

async function hide(sender, tokens) {
  loadCore().catch(() => {}); // read at the same time as the settings
  const [hot, { enabled, sites, groups }] = await Promise.all([loadHot(), getSettings()]);
  if (!enabled || !sender.tab || isAllowed(hostOf(sender.tab.url ?? sender.url), sites)) return false;
  const host = hostOf(sender.url);
  let { selectors, generic } = await selectorsFor(host, groups, tokens);
  if (!tokens && generic && hot.has(host)) {
    const known = hot.get(host);
    selectors = [...new Set([...selectors, ...known])];
    sentEarly.set(sender.documentId, new Set(known));
    if (sentEarly.size > 100) sentEarly.delete(sentEarly.keys().next().value);
  } else if (tokens && selectors.length) {
    if (!sender.tab.incognito) remember(hot, host, selectors);
    const early = sentEarly.get(sender.documentId);
    if (early) selectors = selectors.filter((s) => !early.has(s));
  }
  if (!tokens) {
    const scripted = selectors.filter((s) => s[0] === '{');
    if (scripted.length) {
      selectors = selectors.filter((s) => s[0] !== '{');
      chrome.scripting.executeScript({
        target: { tabId: sender.tab.id, documentIds: [sender.documentId] },
        func: runProcedural, args: [scripted.map((s) => JSON.parse(s))],
      }).catch(() => {});
    }
  }
  if (selectors.length) insertHidingCss(sender, selectors); // the page does not wait for this
  if (!tokens && generic) loadIndex().catch(() => {}); // will be needed shortly
  return generic && groups.ads ? 'ads' : generic; // 'ads': boxes that stay empty may be closed as well
}

// ---------- Applying settings ----------

const MAX_LIST_RULES = 29900; // Chromium allows 30000 dynamic rules

function sitePattern(host) {
  const exact = /^[\d.]+$/.test(host) || host.startsWith('[');
  return exact ? `*://${host}/*` : `*://*.${host}/*`;
}

async function replaceListRules(rules) {
  // Ids that do not exist are ignored: this is faster than reading all the old rules first.
  const removeRuleIds = Array.from({ length: MAX_LIST_RULES }, (_, i) => i + FIRST_LIST_RULE);
  // A single invalid rule rejects the whole set: drop it and try again.
  for (let bad = 0; ; bad++) {
    try {
      await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds, addRules: rules });
      return rules.length;
    } catch (e) {
      const id = Number(/rule with id (\d+)/i.exec(e.message)?.[1]);
      const rest = rules.filter((r) => r.id !== id);
      if (bad >= 100 || rest.length === rules.length) throw e;
      rules = rest;
    }
  }
}

const except = (sites) => sites.length > 0 && { excludeMatches: sites.map(sitePattern) };
const pageScript = (id, matches, js, sites, persistAcrossSessions = true) => ({
  id, matches, js, ...except(sites),
  world: 'MAIN', runAt: 'document_start', allFrames: true, persistAcrossSessions,
});

// Thousands of sites need a fix, but Chromium compares every page with every registered address.
// So a site is registered when it is first visited, while its server is still answering.
const MAX_FIXED = 100;
function isFixed(group, host) {
  const list = fixedSites(group), wanted = hash(host) & 0xffffff;
  for (let from = 0, to = list.length - 1; from <= to;) {
    const middle = (from + to) >> 1;
    if (list[middle] === wanted) return true;
    if (list[middle] < wanted) from = middle + 1; else to = middle - 1;
  }
  return false;
}
function fixFiles(group, host) {
  const key = hostKeys(host).find((k) => isFixed(group, k));
  if (!key) return null;
  // The same choice as in the generator: by the main word of the address.
  const p = key.split('.');
  const word = p.length > 2 && p.at(-1).length === 2 && p.at(-2).length <= 3 && p.at(-1) !== '*' ? p.at(-3) : p.at(-2);
  // The rules of the site, rules that many sites share, then the code.
  const { files, prefix } = FIXES[group];
  return [`scriptlets/${prefix}${hash(word) % files}.js`, ...(group === 'ads' ? ['scriptlets/common.js'] : []), 'scriptlets/run.js'];
}
async function fixSite(host) {
  const found = Object.keys(FIXES).map((group) => [group, fixFiles(group, host)]).filter(([, files]) => files);
  if (!found.length) return;
  const { enabled, sites, groups } = await getSettings();
  if (!enabled || isAllowed(host, sites)) return;
  const known = (await chrome.scripting.getRegisteredContentScripts()).map((s) => s.id).filter((x) => x.startsWith('site_'));
  // Each group has its own switch, so it is registered on its own: 'site_ads_example.com'.
  const missing = found.map(([group, files]) => ({ group, files, id: `site_${group}_${host}` })).filter((x) => groups[x.group] && !known.includes(x.id));
  if (!missing.length) return;
  if (known.length >= MAX_FIXED) await chrome.scripting.unregisterContentScripts({ ids: known });
  await chrome.scripting.registerContentScripts(
    missing.map(({ id, files }) => pageScript(id, [`*://${host}/*`], files, sites, false)), // visited addresses are never written to the disk
  );
  return missing.map((x) => x.files);
}
// A very fast server may answer before the first registration is done: then the script is added by hand.
const fixing = new Map(); // host -> promise of the files, or of nothing when it was registered long ago
function startFix(host) {
  if (fixing.has(host)) return;
  const own = fixSite(host).catch(() => {});
  fixing.set(host, own);
  own.then(() => setTimeout(() => fixing.delete(host), 1000));
}
chrome.webNavigation.onCommitted.addListener(async (d) => {
  for (const files of await fixing.get(hostOf(d.url)) ?? []) {
    chrome.scripting.executeScript({
      target: { tabId: d.tabId, frameIds: [d.frameId] }, files, world: 'MAIN', injectImmediately: true,
    }).catch(() => {});
  }
});

// Changing one dynamic rule makes Chromium rewrite all of them, which takes a second or two.
// Pages opened meanwhile wait as well. So a newly excluded site works at once through a session rule,
// and the lasting rule is written half a minute later, when the page has long been reloaded.
const siteState = (sites) => JSON.stringify({ sites });
const siteRules = (sites) => (sites.length ? [{
  id: SITE_RULE,
  priority: 100,
  action: { type: 'allowAllRequests' },
  condition: { requestDomains: sites, resourceTypes: ['main_frame'] },
}] : []);
async function saveSites() {
  const { sites } = await getSettings(); // read again: they may have changed while this was waiting
  const { siteStamp } = await chrome.storage.local.get('siteStamp');
  if (siteStamp !== siteState(sites)) {
    await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds: [SITE_RULE, OLD_OFF_RULE], addRules: siteRules(sites) });
    await chrome.storage.local.set({ siteStamp: siteState(sites) });
  }
  await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [SITE_RULE] });
}
async function applySites(sites, siteStamp) {
  const saved = siteStamp && JSON.parse(siteStamp).sites;
  if (!saved || sites.length <= saved.length || !saved.every((d) => sites.includes(d))) return saveSites();
  await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [SITE_RULE], addRules: siteRules(sites) });
  await chrome.alarms.create('sites', { delayInMinutes: 0.5 }); // if the browser is closed earlier, its next start repeats this
}

async function apply() {
  const { enabled, sites, groups } = await getSettings();
  const { lists = {}, applied, appliedRules, customStamp = 0, siteStamp } = await chrome.storage.local.get(['lists', 'applied', 'appliedRules', 'customStamp', 'siteStamp']);
  const { version } = chrome.runtime.getManifest();
  const on = (g) => groups[g] ?? true;

  // Turning protection off enables one ready rule that allows everything: the lists stay in place, ready to be used again.
  // The browser is asked, because an update of the extension resets its rulesets.
  const isOff = (await chrome.declarativeNetRequest.getEnabledRulesets()).includes(OFF_RULESET);
  if (isOff === enabled) {
    await chrome.declarativeNetRequest.updateEnabledRulesets(enabled ? { disableRulesetIds: [OFF_RULESET] } : { enableRulesetIds: [OFF_RULESET] });
  }
  await applySites(sites, siteStamp);

  // Rewriting thousands of rules is only needed when the lists or their selection changed.
  const downloaded = BASE.map((g) => lists[g]?.changed ?? lists[g]?.updated ?? 0);
  const all = [...BASE, ...STATIC_ONLY];
  const stamp = JSON.stringify([version, downloaded, customStamp, all.filter(on)]);
  if (stamp !== applied) {
    await chrome.storage.local.remove('applied');
    // The user's own filters come first, so the limit can never push them out.
    const active = ['mine', ...BASE, 'subs'].filter(on);
    // Strict mode and clean links are switched by the browser itself: the other rules stay as they are.
    const rulesStamp = JSON.stringify([version, downloaded, customStamp, active]);
    if (rulesStamp !== appliedRules) {
      await chrome.storage.local.remove('appliedRules');
      const stored = await chrome.storage.local.get(active.map((g) => 'rules_' + g));
      const ready = await Promise.all(active.map((g) => (stored['rules_' + g] ? unpackRules(stored['rules_' + g]) : BASE.includes(g) ? readBundled(g) : [])));
      const rules = ready.flat();
      const listRules = await replaceListRules(rules.slice(0, MAX_LIST_RULES).map((r, i) => ({ ...r, id: i + FIRST_LIST_RULE })));
      await chrome.storage.local.set({ appliedRules: rulesStamp, listRules, skippedRules: Math.max(0, rules.length - MAX_LIST_RULES) });
    }
    await chrome.declarativeNetRequest.updateEnabledRulesets({
      enableRulesetIds: STATIC_ONLY.filter(on),
      disableRulesetIds: STATIC_ONLY.filter((g) => !on(g)),
    });
    await chrome.storage.local.set({ applied: stamp });
  }

  // The same for scripts and styles that are added to pages of particular sites.
  const player = enabled && on('ads'), hidden = YOUTUBE_PARTS.filter((part) => enabled && groups[part]);
  const sponsors = enabled && (groups.sponsors || groups.sponsorsAuto);
  const scriptStamp = JSON.stringify([version, player, on('cookies'), on('annoyances'), hidden, sponsors, sites]);
  // The browser is asked as well: a script that got lost would otherwise never come back.
  const wanted = [player && 'youtube', player && 'twitch', ...hidden, sponsors && 'sponsor'].filter(Boolean);
  const present = (await chrome.scripting.getRegisteredContentScripts()).map((s) => s.id);
  if ((await chrome.storage.local.get('scripts')).scripts !== scriptStamp || !wanted.every((id) => present.includes(id))) {
    await chrome.storage.local.remove('scripts');
    await chrome.scripting.unregisterContentScripts();
    const scripts = [];
    if (player) scripts.push({ ...pageScript('youtube', YOUTUBE, ['youtube.js'], sites), css: ['youtube.css'] });
    if (player) scripts.push({ ...pageScript('twitch', ['*://*.twitch.tv/*'], ['twitch.js'], sites), css: ['twitch.css'] });
    for (const part of hidden) scripts.push({
      id: part, matches: ['*://*.youtube.com/*'], css: [part + '.css'], runAt: 'document_start', ...except(sites),
    });
    if (sponsors) scripts.push({
      id: 'sponsor', matches: YOUTUBE, js: ['sponsor.js'], css: ['sponsor.css'], runAt: 'document_start', allFrames: true, ...except(sites),
    });
    if (scripts.length) await chrome.scripting.registerContentScripts(scripts);
    await chrome.storage.local.set({ scripts: scriptStamp });
    await switchParts(hidden, sites);
    if (sponsors) await addSponsors(sites);
  }
  await chrome.declarativeNetRequest.setExtensionActionOptions({ displayActionCountAsBadgeText: enabled });
  await chrome.action.setBadgeBackgroundColor({ color: BADGE_COLOR });
}

// Registered styles reach only pages opened later, so YouTube tabs that are already open are switched here.
// A registered style cannot be taken out of a page: the attribute turns it off instead (see shorts.css).
async function switchParts(hidden, sites) {
  const tabs = await chrome.tabs.query({ url: '*://*.youtube.com/*', discarded: false });
  await Promise.all(tabs.flatMap((tab) => YOUTUBE_PARTS.map(async (part) => {
    const target = { tabId: tab.id }, files = [part + '.css'];
    const hide = hidden.includes(part) && !isAllowed(hostOf(tab.url), sites);
    try {
      await chrome.scripting.executeScript({
        target, injectImmediately: true, args: ['data-adshield-' + part, !hide],
        func: (name, show) => document.documentElement.toggleAttribute(name, show),
      });
      await chrome.scripting.removeCSS({ target, files }); // never two copies
      if (hide) await chrome.scripting.insertCSS({ target, files });
    } catch { /* the tab was closed or shows an error page */ }
  })));
}

// ---------- Sponsored parts of videos ----------

// Tabs that are already open. Their script asks again after every change of the settings, so it is never taken out.
async function addSponsors(sites) {
  const tabs = await chrome.tabs.query({ url: YOUTUBE, discarded: false });
  await Promise.all(tabs.filter((tab) => !isAllowed(hostOf(tab.url), sites)).map(async (tab) => {
    try {
      const target = { tabId: tab.id }, files = ['sponsor.css'];
      await chrome.scripting.removeCSS({ target, files }); // never two copies
      await chrome.scripting.insertCSS({ target, files });
      await chrome.scripting.executeScript({ target, files: ['sponsor.js'] });
    } catch { /* the tab was closed or shows an error page */ }
  }));
}

// The database is asked with the first four characters of a hash. They fit many videos, all of them are sent,
// and the right one is chosen here: the server does not learn which video is watched.
const SPONSORS = 'https://sponsor.ajay.app/api/skipSegments/';
async function sponsoredParts(id) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(id)));
  const start = [...bytes.subarray(0, 2)].map((b) => b.toString(16).padStart(2, '0')).join('');
  const r = await fetch(SPONSORS + start, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(8000) });
  if (r.status === 404) return []; // nothing is known about any of these videos
  if (!r.ok) throw new Error(`SponsorBlock: ${r.status}`);
  const videos = await r.json();
  const found = (Array.isArray(videos) ? videos : []).find((v) => v?.videoID === id)?.segments ?? [];
  return joinParts(found
    .filter((s) => s.category === 'sponsor' && s.actionType === 'skip' && (s.votes >= 0 || s.locked) && s.segment?.every(Number.isFinite))
    .map((s) => [s.segment[0], s.segment[1], Number(s.videoDuration) || 0])
    .filter(([from, to]) => from >= 0 && to - from >= 1));
}
// Parts that overlap or touch are skipped in one step.
function joinParts(parts) {
  const joined = [];
  for (const [from, to, length] of parts.toSorted((a, b) => a[0] - b[0])) {
    const last = joined.at(-1);
    if (last && from <= last[1] + 0.5 && last[2] === length) last[1] = Math.max(last[1], to);
    else joined.push([from, to, length]);
  }
  return joined;
}
async function sponsors(sender, id) {
  const { enabled, sites, groups } = await getSettings();
  if (!enabled || !(groups.sponsors || groups.sponsorsAuto) || !/^[\w-]{11}$/.test(id)) return null;
  if (!sender.tab || !/(?:^|\.)youtube(?:-nocookie)?\.com$/.test(hostOf(sender.url)) || isAllowed(hostOf(sender.tab.url ?? sender.url), sites)) return null;
  const parts = await sponsoredParts(id);
  if (!parts.length) return null;
  const lang = pickLang((await chrome.storage.local.get('lang')).lang);
  return { parts, auto: groups.sponsorsAuto, text: { skip: translate(lang, 'skipSponsor'), skipped: translate(lang, 'sponsorSkipped') } };
}

async function saveSettings(change) {
  await chrome.storage.local.set(change);
  settingsPromise = undefined;
  forgetHot();
}

function setState({ enabled, groups, site, siteAllowed, pause }) {
  return serial(async () => {
    const s = structuredClone(await getSettings());
    if (enabled !== undefined) {
      s.enabled = Boolean(enabled);
      s.pausedUntil = 0;
    }
    if (pause > 0) {
      s.enabled = false;
      s.pausedUntil = Date.now() + pause * 60000;
      await chrome.alarms.create('resume', { when: s.pausedUntil });
    }
    if (groups) for (const g of Object.keys(DEFAULTS.groups)) if (g in groups) s.groups[g] = Boolean(groups[g]);
    if (site) {
      const host = normalizeHost(site);
      if (!host) throw new Error('invalid site');
      // Also drop the parent domain, otherwise the site would stay excluded.
      s.sites = s.sites.filter((d) => !hostKeys(host).includes(d));
      if (siteAllowed) s.sites.push(host);
    }
    await saveSettings(s);
    await apply();
  });
}

// Ends a temporary pause when its time has come, also after the browser was closed in the meantime.
const resumeIfDue = () => serial(async () => {
  const s = await getSettings();
  if (!s.pausedUntil) return;
  if (Date.now() < s.pausedUntil) {
    await chrome.alarms.create('resume', { when: s.pausedUntil });
    return;
  }
  await saveSettings({ ...s, enabled: true, pausedUntil: 0 });
  await apply();
});

function normalizeHost(text) {
  const host = hostOf(/^https?:\/\//i.test(text) ? text : 'http://' + String(text).trim());
  return /^[a-z0-9.-]+$/.test(host) ? host.replace(/^www\./, '') : '';
}

// ---------- User filters and subscriptions ----------

const subKey = (url) => 'sub:' + url;

async function convertMine() {
  const { myFilters = '' } = await chrome.storage.local.get('myFilters');
  return convertLists([myFilters], 6); // a higher priority, so own filters win over every list
}
async function convertSubs() {
  const { subs = [] } = await chrome.storage.local.get('subs');
  const keys = subs.filter((s) => s.on).map((s) => subKey(s.url));
  const texts = await chrome.storage.local.get(keys);
  return convertLists(keys.map((k) => texts[k]).filter(Boolean));
}

// The storage returns the keys of objects in alphabetical order: without sorting, the same rules would never look the same.
const asText = (value) => JSON.stringify(value, (key, v) => (v && typeof v === 'object' && !Array.isArray(v)
  ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v));

// Converts the user's filters ('mine') and subscribed lists ('subs'). Must run inside serial().
async function compileCustom(groups) {
  await chrome.storage.local.remove('customPrint'); // set again by the next update, when everything is known to be in place
  const stored = await chrome.storage.local.get(groups.flatMap((g) => ['rules_' + g, 'cos_' + g]));
  const before = {}, after = {}, update = {};
  for (const g of groups) {
    const { rules, cosmetic } = await (g === 'mine' ? convertMine() : convertSubs());
    before[g] = stored['cos_' + g];
    after[g] = update['cos_' + g] = cosmetic;
    update['rules_' + g] = rules;
    if (asText(stored['rules_' + g] ?? []) !== asText(rules)) update.customStamp = Date.now();
  }
  await updateData(before, after, update);
  await apply();
}

const setFilters = (text) => serial(async () => {
  await chrome.storage.local.set({ myFilters: String(text).slice(0, 1e6) });
  await compileCustom(['mine']);
});

function addPickedFilter(sender, selector) {
  const host = normalizeHost(sender.tab?.url ?? '');
  if (!host || typeof selector !== 'string' || !selector || selector.length > 2000 || /[\r\n{}]/.test(selector)) {
    throw new Error('invalid selector');
  }
  insertHidingCss(sender, [selector]);
  return serial(async () => {
    const { myFilters = '' } = await chrome.storage.local.get('myFilters');
    const line = `${host}##${selector}`;
    if (myFilters.split('\n').includes(line)) return;
    await chrome.storage.local.set({ myFilters: (myFilters.trimEnd() + '\n' + line).trimStart() + '\n' });
    await compileCustom(['mine']);
  });
}

async function downloadSub(sub) {
  try {
    const text = await downloadList(sub.url, false);
    await chrome.storage.local.set({ [subKey(sub.url)]: text });
    return { ...sub, updated: Date.now(), error: undefined };
  } catch (e) {
    return { ...sub, error: e.message }; // the previously downloaded copy stays in use
  }
}

// Turns a list on or off; unknown URLs are added as custom lists.
async function setSub({ url, name, on = true, remove = false }) {
  const u = new URL(url);
  if (u.protocol !== 'https:') throw new Error('invalid address');
  let sub = { url: u.href, name: String(name || u.hostname).slice(0, 80), on };
  if (on && !remove) {
    sub = await downloadSub(sub);
    if (sub.error) throw new Error(sub.error);
  }
  await serial(async () => {
    const { subs = [] } = await chrome.storage.local.get('subs');
    const at = subs.findIndex((s) => s.url === sub.url);
    if (remove) subs.splice(at, at < 0 ? 0 : 1);
    else if (at < 0) subs.push(sub);
    else subs[at] = { ...subs[at], ...sub, name: subs[at].name };
    if (remove || !on) await chrome.storage.local.remove(subKey(sub.url));
    await chrome.storage.local.set({ subs });
    await compileCustom(['subs']);
  });
}

async function importBackup(data) {
  if (data?.app !== 'AdShield' || typeof data.settings !== 'object') throw new Error('not an AdShield backup');
  const { enabled = true, sites = [], groups = {} } = data.settings;
  await serial(async () => {
    await saveSettings({
      enabled: Boolean(enabled),
      sites: [...new Set(sites.map(normalizeHost).filter(Boolean))],
      groups: Object.fromEntries(Object.entries(DEFAULTS.groups).map(([g, usual]) => [g, Boolean(groups[g] ?? usual)])),
      pausedUntil: 0,
    });
    const subs = (data.subs ?? []).filter((s) => /^https:\/\//.test(s?.url))
      .map((s) => ({ url: new URL(s.url).href, name: String(s.name ?? s.url).slice(0, 80), on: Boolean(s.on) }));
    await chrome.storage.local.set({ subs, myFilters: String(data.myFilters ?? '').slice(0, 1e6) });
    await compileCustom(['mine', 'subs']);
  });
  if (Object.hasOwn(LANGS, data.lang)) { // backups of earlier versions have no language
    await chrome.storage.local.set({ lang: data.lang });
    await addMenu();
  }
  await updateOnce();
}

// ---------- Daily list updates ----------

// The lists are checked every 6 hours. An hour less than a day, so that every fourth check finds them old enough:
// with a full day it could come a few seconds too early, and the update would wait for the fifth.
const DAY = 23 * 60 * 60000;

// A new version of the extension may read the same lists differently.
const sourceOf = (g) => [chrome.runtime.getManifest().version, ...LIST_URLS[g]].join();

// Tells whether texts have changed. Two numbers of 32 bits, computed without a copy of the texts, which have 12 MB.
async function fingerprint(texts) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (const text of texts) {
    for (let i = 0; i < text.length;) {
      for (const end = Math.min(i + 500000, text.length); i < end; i++) {
        const c = text.charCodeAt(i);
        a = Math.imul(a ^ c, 2654435761);
        b = Math.imul(b ^ c, 1597334677);
        a ^= a >>> 15;
        b ^= b >>> 13;
      }
      await breathe();
    }
    a = Math.imul(a ^ text.length, 2246822507); // the same lines divided in another way are something else
  }
  return `${(a >>> 0).toString(36)}.${(b >>> 0).toString(36)}`;
}
const KEEP_WITHOUT = 14 * 24 * 3600e3; // so long the rules in use are kept when one of their lists is gone

async function updateLists() {
  // Each group updates on its own: one unavailable server does not hold back the others.
  const { subs = [] } = await chrome.storage.local.get('subs');
  const [base, freshSubs] = await Promise.all([
    Promise.allSettled(BASE.map(downloadGroup)),
    Promise.all(subs.map((s) => (s.on ? downloadSub(s) : s))),
  ]);
  const errors = [];
  // One group after another. Everything is saved in one step together with its status: the data of single sites
  // stands in the same places for all groups, so saving each group alone would write all of it four times.
  const { lists: before = {}, core } = await chrome.storage.local.get(['lists', 'core']);
  const status = {}, fresh = {}, sources = {};
  for (const [i, g] of BASE.entries()) {
    try {
      if (base[i].status === 'rejected') throw base[i].reason;
      // The annoyances list repeats the whole cookie list, which has a switch of its own.
      const missing = missingLists(g, base[i].value);
      if (missing.length && before[g]?.rules && !before[g].missing && Date.now() - before[g].updated < KEEP_WITHOUT) {
        throw new Error(`${missing.join(', ')}: HTTP 404`);
      }
      const lost = missing.length ? { missing, error: `${missing.join(', ')}: HTTP 404` } : { missing: undefined, error: undefined };
      const texts = base[i].value, skip = g === 'annoyances' ? base[BASE.indexOf('cookies')].value ?? [] : [];
      // Nothing new in these lists: the rules in use stay as they are, and the browser does not have to read them again.
      const print = await fingerprint([...texts, ...skip]);
      const old = before[g];
      if (old?.print === print && old.from === sourceOf(g) && core?.layout === LAYOUT) {
        status[g] = { ...old, updated: Date.now(), ...lost };
        continue;
      }
      if (g !== 'cookies') base[i] = null; // these texts are large and no longer needed
      const { rules, cosmetic } = await convertLists(texts, 0, skip);
      if (rules.length < 300) throw new Error(`unexpected number of rules: ${rules.length}`);
      const now = Date.now();
      fresh[g] = cosmetic;
      sources['rules_' + g] = packRules(rules);
      status[g] = { updated: now, changed: now, print, rules: rules.length, from: sourceOf(g), ...lost };
    } catch (e) {
      errors.push(e);
      status[g] = { ...before[g], error: e.message }; // the lists downloaded earlier stay in use
    }
  }
  await serial(async () => {
    if (!Object.keys(fresh).length) return chrome.storage.local.set({ lists: status });
    // If the browser stops the worker after this, the rules are applied on its next start.
    return updateData({}, fresh, { ...sources, lists: status, applied: '' });
  });
  await serial(async () => {
    const { subs: current = [] } = await chrome.storage.local.get('subs');
    // Lists may have been switched while downloading: only refresh those that still exist.
    const merged = current.map((s) => {
      const fresh = freshSubs.find((f) => f.url === s.url);
      return fresh && s.on ? { ...s, updated: fresh.updated, error: fresh.error } : s;
    });
    await chrome.storage.local.set({ subs: merged });
    // Nothing new in the regional, custom and own filters: what was made of them stays in use.
    const { myFilters = '', customPrint } = await chrome.storage.local.get(['myFilters', 'customPrint']);
    const keys = merged.filter((s) => s.on).map((s) => subKey(s.url));
    const texts = await chrome.storage.local.get(keys);
    const print = [chrome.runtime.getManifest().version, LAYOUT, ...keys, await fingerprint([myFilters, ...keys.map((k) => texts[k] ?? '')])].join();
    if (print === customPrint) return apply();
    await compileCustom(['mine', 'subs']);
    await chrome.storage.local.set({ customPrint: print });
  });
  if (errors.length === BASE.length) throw errors[0];
}

let updating;
function updateOnce() {
  updating ??= updateLists().finally(() => { updating = undefined; });
  return updating;
}

async function updateIfDue() {
  const { lists = {} } = await chrome.storage.local.get('lists');
  // An update of the extension may bring new sources: they are downloaded right away.
  const due = (l) => !l || l.error || Date.now() - (l.updated ?? 0) >= DAY;
  if (BASE.some((g) => due(lists[g]) || lists[g].from !== sourceOf(g))) await updateOnce();
}
const tryUpdate = () => updateIfDue().catch((e) => console.warn('AdShield: lists not updated:', e));

// A failed update is repeated at the next check. After a night with the computer off, a check that was missed is made up for soon after the start.
async function schedule() {
  if (!await chrome.alarms.get('lists')) {
    await chrome.alarms.create('lists', { delayInMinutes: 5, periodInMinutes: 360 });
  }
}
chrome.alarms.onAlarm.addListener((a) => {
  if (a.name === 'lists') tryUpdate();
  if (a.name === 'resume') resumeIfDue().catch(() => {});
  if (a.name === 'sites') serial(saveSites).catch(() => {});
});

chrome.runtime.onInstalled.addListener(() => {
  loadCore().catch((e) => console.error('AdShield:', e)); // lay out the data ahead of time
  schedule();
  addMenu().catch(() => {});
  serial(() => chrome.storage.local.remove('scripts')); // the browser forgets them on every update
  serial(apply).then(tryUpdate, () => {});
  startInOpenTabs().catch(() => {});
});
// Pages that were open before the installation or update are cleaned without a reload.
async function startInOpenTabs() {
  for (const tab of await chrome.tabs.query({ url: ['http://*/*', 'https://*/*'], discarded: false })) {
    await chrome.scripting.executeScript({ target: { tabId: tab.id, allFrames: true }, files: ['content.js'] }).catch(() => {});
  }
}
// If the browser stopped the worker halfway through applying the settings, finish the job on its next start.
setTimeout(() => serial(async () => {
  const { applied, scripts } = await chrome.storage.local.get(['applied', 'scripts']);
  if (!applied || !scripts) await apply();
}).catch(() => {}), 5000);
chrome.runtime.onStartup.addListener(() => {
  // Rules and scripts persist between sessions: this only checks them and restores what is missing.
  serial(apply).catch(() => {});
  schedule();
  resumeIfDue().catch(() => {});
});

// ---------- Element picker, menu and shortcuts ----------

// The menu item speaks the language chosen in the menu, or else the language of the browser.
async function addMenu() {
  const { lang } = await chrome.storage.local.get('lang');
  await chrome.contextMenus.removeAll();
  chrome.contextMenus.create({
    id: 'pick', title: translate(pickLang(lang), 'pick') + '…', contexts: ['all'], documentUrlPatterns: ['http://*/*', 'https://*/*'],
  });
}

const startPicker = (tabId) => chrome.scripting.executeScript({ target: { tabId }, files: ['ui/i18n.js', 'ui/picker.js'] });

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'pick' && tab) startPicker(tab.id).catch(() => {}); // not allowed on browser pages
});
chrome.commands.onCommand.addListener(async (command, tab) => {
  if (!/^https?:/.test(tab?.url ?? '')) return;
  if (command === 'pick-element') startPicker(tab.id).catch(() => {});
  if (command === 'toggle-site') {
    const { sites } = await getSettings();
    const site = hostOf(tab.url).replace(/^www\./, '');
    await setState({ site, siteAllowed: !isAllowed(site, sites) });
    chrome.tabs.reload(tab.id);
  }
});

// ---------- Statistics (numbers only, never leave the device) ----------

let statsPromise, seenPromise;
const loadStats = () => (statsPromise ??= chrome.storage.local.get({ stats: { total: 0, since: Date.now(), days: {} } }).then((s) => s.stats));
const loadSeen = () => (seenPromise ??= chrome.storage.session.get({ seen: {} }).then((s) => s.seen));
const dayKey = (d = new Date()) => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

// Chromium keeps the number of blocked requests per tab on the badge. We add only what is new since last time.
async function countBlocked(tabId, badge) {
  const [seen, stats] = await Promise.all([loadSeen(), loadStats()]);
  const n = Number(await badge) || 0;
  const added = n - (seen[tabId] ?? 0);
  if (added <= 0) return;
  seen[tabId] = n;
  const day = dayKey();
  stats.total += added;
  stats.days[day] = (stats.days[day] ?? 0) + added;
  for (const old of Object.keys(stats.days).sort().slice(0, -30)) delete stats.days[old];
  await Promise.all([chrome.storage.session.set({ seen }), chrome.storage.local.set({ stats })]);
}
async function forgetTab(tabId) {
  const seen = await loadSeen();
  if (!(tabId in seen)) return;
  delete seen[tabId];
  await chrome.storage.session.set({ seen });
}

// Statistics wait a second, so they never compete with hiding ads on a page that is just opening.
let pending = [], statsTimer, statsQueue = Promise.resolve();
function later(task) {
  pending.push(task);
  statsTimer ??= setTimeout(flushStats, 1000);
}
function flushStats() {
  clearTimeout(statsTimer);
  statsTimer = undefined;
  for (const task of pending.splice(0)) statsQueue = statsQueue.then(task).catch(() => {});
  return statsQueue;
}
function noteBlocked(tabId) {
  const badge = chrome.action.getBadgeText({ tabId }).catch(() => ''); // read now: the next page resets it
  later(() => countBlocked(tabId, badge));
}
const isMainPage = (d) => d.frameId === 0 && d.documentLifecycle !== 'prerender';

// ---------- Ad pop-up tabs ----------

const openedTabs = new Map(); // tabId -> host of the site that opened the tab

async function checkPopup(tabId, url, opener) {
  const host = hostOf(url);
  if (!host) return;
  const { enabled, sites, groups } = await getSettings();
  if (!enabled || !groups.ads || isAllowed(opener, sites)) return;
  if ((await isAdHost(host) && !hostKeys(opener).includes(host)) || (opener && matchesTabRule(await loadTabRules(), url, opener))) {
    openedTabs.delete(tabId);
    await chrome.tabs.remove(tabId);
  }
}

chrome.webNavigation.onCreatedNavigationTarget.addListener(async (d) => {
  openedTabs.set(d.tabId, '');
  const src = await chrome.tabs.get(d.sourceTabId).catch(() => null);
  const opener = hostOf(src?.url ?? '');
  if (openedTabs.has(d.tabId)) openedTabs.set(d.tabId, opener);
  checkPopup(d.tabId, d.url, opener).catch(() => {});
});
chrome.webNavigation.onBeforeNavigate.addListener((d) => {
  prepare(d.url).catch(() => {});
  if (!isMainPage(d)) return;
  noteBlocked(d.tabId);
  if (openedTabs.has(d.tabId)) checkPopup(d.tabId, d.url, openedTabs.get(d.tabId)).catch(() => {});
});
chrome.webNavigation.onCommitted.addListener((d) => { if (isMainPage(d)) later(() => forgetTab(d.tabId)); });
chrome.webNavigation.onCompleted.addListener((d) => {
  if (!isMainPage(d)) return;
  noteBlocked(d.tabId);
  // The page has loaded: from now on this is a normal tab.
  if (d.url !== 'about:blank') openedTabs.delete(d.tabId);
});
chrome.tabs.onRemoved.addListener((id) => {
  openedTabs.delete(id);
  later(() => forgetTab(id));
});

// ---------- Messages ----------

const PAGE_ACTIONS = { // only from the extension's own pages
  set: setState,
  update: () => updateOnce(),
  filters: (m) => setFilters(m.text),
  sub: setSub,
  import: (m) => importBackup(m.data),
  pick: (m) => startPicker(m.tabId),
  stats: async (m) => { if (m.tabId) noteBlocked(m.tabId); await flushStats(); return loadStats(); },
};

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg.type === 'hide') {
    hide(sender, msg.tokens ?? null).then(reply, () => reply(false)); // the tab may already be closed
    return true;
  }
  if (msg.type === 'sponsors') {
    sponsors(sender, String(msg.video)).then(reply, () => reply({ failed: true })); // asked again a few times, the video just plays
    return true;
  }
  if (msg.type === 'press') {
    if (sender.tab) stateOf(sender.tab.id).url ||= sender.tab.url ?? '';
    return false;
  }
  if (msg.type === 'link') {
    if (sender.tab) noteLink(sender.tab.id, String(msg.url), Boolean(msg.followed));
    return false;
  }
  const action = msg.type === 'addFilter' ? () => addPickedFilter(sender, msg.selector)
    : sender.url?.startsWith(chrome.runtime.getURL('')) && Object.hasOwn(PAGE_ACTIONS, msg.type) ? () => PAGE_ACTIONS[msg.type](msg) : null;
  if (!action) return false;
  Promise.resolve().then(action).then((value) => reply({ ok: true, value }), (e) => reply({ ok: false, error: e.message }));
  return true;
});
