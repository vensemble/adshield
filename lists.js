'use strict';
// Downloads filter lists and converts them to declarativeNetRequest rules.

// Groups match the switches in the menu.
const LIST_URLS = {
  ads: ['https://easylist.to/easylist/easylist.txt'],
  privacy: [
    'https://easylist.to/easylist/easyprivacy.txt',
    'https://raw.githubusercontent.com/hagezi/dns-blocklists/main/adblock/pro.plus.mini.txt',
  ],
  cookies: ['https://secure.fanboy.co.nz/fanboy-cookiemonster.txt'],
};
const LIST_NAMES = { ads: 'EasyList', privacy: 'EasyPrivacy + HaGeZi Multi Pro++ mini', cookies: 'Fanboy Cookie List' };

// Optional regional lists offered in the dashboard.
const ABP = 'https://easylist-downloads.adblockplus.org/';
const CATALOG = [
  { lang: 'de', name: 'EasyList Germany', url: 'https://easylist.to/easylistgermany/easylistgermany.txt' },
  { lang: 'fr', name: 'Liste FR', url: ABP + 'liste_fr.txt' },
  { lang: 'es', name: 'EasyList Spanish', url: ABP + 'easylistspanish.txt' },
  { lang: 'it', name: 'EasyList Italy', url: ABP + 'easylistitaly.txt' },
  { lang: 'pt', name: 'EasyList Portuguese', url: ABP + 'easylistportuguese.txt' },
  { lang: 'pl', name: 'EasyList Polish', url: ABP + 'easylistpolish.txt' },
  { lang: 'nl', name: 'EasyList Dutch', url: ABP + 'easylistdutch.txt' },
  { lang: 'zh', name: 'EasyList China', url: ABP + 'easylistchina.txt' },
  { lang: 'ja', name: 'AdGuard Japanese', url: 'https://filters.adtidy.org/extension/chromium/filters/7.txt' },
  { lang: 'tr', name: 'AdGuard Turkish', url: 'https://filters.adtidy.org/extension/chromium/filters/13.txt' },
];

const TYPES = {
  script: 'script', image: 'image', stylesheet: 'stylesheet', xmlhttprequest: 'xmlhttprequest',
  subdocument: 'sub_frame', object: 'object', media: 'media', font: 'font',
  websocket: 'websocket', ping: 'ping', other: 'other',
};
const HOST = /^(?=.{3,253}$)[a-z0-9_-]+(\.[a-z0-9_-]+)+$/;
const HOSTS_LINE = /^(?:0\.0\.0\.0|127\.0\.0\.1)\s+([\w.-]+)(?:\s*#.*)?$/; // hosts file format
const SEPARATOR = /#@#|#\?#|#\$#|#%#|##/;
const OPTIONS = /\$(~?[a-z][a-z0-9_-]*(?:=[^$]*)?(?:,.*)?)$/;
// Found on almost any page, so content.js does not report them.
const COMMON_ATTRS = new Set(['href', 'src', 'style', 'title', 'alt', 'width', 'height', 'type', 'name', 'target', 'rel']);
const isAscii = (s) => /^[\x00-\x7f]*$/.test(s);

function puny(d) {
  d = d.trim().toLowerCase().replace(/^\.+|\.+$/g, '');
  if (isAscii(d)) return d;
  try { return new URL('http://' + d).hostname; } catch { return ''; }
}
const uniq = (a) => [...new Set(a)].sort();
const add = (map, key, value) => {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(value);
};

// A token the selector cannot match without: '.class', '#id', '@link domain', '<custom-tag',
// '[attribute' or '~part of a class or id'. '' means unknown: such a selector is always inserted.
function selectorToken(sel) {
  if (/,|:is\(|:where\(/.test(sel)) return '';
  const bare = sel.replace(/\[[^\]]*\]/g, '').replace(/:not\([^)]*\)/g, '');
  const name = /[.#](?:\\[0-9a-f]{1,6}\s?|\\.|[\w-])+/i.exec(bare)?.[0];
  if (name) {
    return name.replace(/\\([0-9a-f]{1,6})\s?|\\(.)/gi,
      (_, hex, ch) => (hex ? String.fromCodePoint(parseInt(hex, 16)) : ch));
  }
  const link = /\[href[\^*]="(?:https?:)?[/.:]*([a-z0-9-]+(?:\.[a-z0-9-]+)+)[/?"]/.exec(sel);
  if (link && !sel.includes(':not(')) return '@' + link[1];
  const tag = /^([a-z][a-z0-9]*-[a-z0-9-]*)/i.exec(bare);
  if (tag) return '<' + tag[1].toLowerCase();
  for (const [, attr, value] of sel.replace(/:not\([^)]*\)/g, '').matchAll(/\[([\w-]+)(?:[\^*$~|]?="?([^"\]]*))?/g)) {
    const name = attr.toLowerCase();
    if (name === 'id' || name === 'class') {
      const word = (value ?? '').split(/\s+/).sort((a, b) => b.length - a.length)[0];
      if (word.length > 2) return '~' + word;
    } else if (!COMMON_ATTRS.has(name)) return '[' + name;
  }
  return '';
}

// boost raises the priority of all rules, so the user's filters win over the lists.
async function convertLists(texts, boost = 0) {
  const specific = new Map(), excepts = new Map(), globalExcept = new Set();
  const generic = new Set(), noHide = new Set(), noGeneric = new Set();
  const popups = new Set(), popupAllow = new Set();
  const all = [];

  function cosmetic(line, m) {
    if (m[0] === '#$#' || m[0] === '#%#') return;
    const sel = line.slice(m.index + m[0].length).trim().replaceAll(':-abp-has(', ':has(');
    if (!sel || sel.includes(':-abp-') || /[{}]|\/\*/.test(sel)) return;
    const doms = line.slice(0, m.index).split(',').filter(Boolean);
    const inc = doms.filter((d) => d[0] !== '~').map(puny);
    const exc = doms.filter((d) => d[0] === '~').map((d) => puny(d.slice(1)));
    if (m[0] === '#@#') {
      inc.filter(Boolean).forEach((d) => add(excepts, d, sel));
      if (!inc.length) globalExcept.add(sel);
      return;
    }
    exc.filter(Boolean).forEach((d) => add(excepts, d, sel));
    if (!inc.length) generic.add(sel);
    inc.filter(Boolean).forEach((d) => add(specific, d, sel));
  }

  function network(line, rules, merged) {
    const allow = line.startsWith('@@');
    if (allow) line = line.slice(2);
    let pat = line, opts = [];
    const m = OPTIONS.exec(line);
    if (m && !(line.startsWith('/') && line.endsWith('/'))) {
      pat = line.slice(0, m.index);
      opts = m[1].split(',');
    }
    const regex = pat.length > 2 && pat.startsWith('/') && pat.endsWith('/') ? pat.slice(1, -1) : '';
    const cond = {}, inc = [], exc = [], flags = new Set();
    for (const o of opts) {
      const neg = o.startsWith('~'), name = o.replace(/^~+/, '');
      if (Object.hasOwn(TYPES, name)) (neg ? exc : inc).push(TYPES[name]);
      else if (name === 'third-party' || name === '3p') cond.domainType = neg ? 'firstParty' : 'thirdParty';
      else if (name === 'match-case') cond.isUrlFilterCaseSensitive = true;
      else if (name.startsWith('domain=')) {
        const ds = name.slice(7).split('|').filter(Boolean);
        const i = ds.filter((d) => d[0] !== '~').map(puny);
        const ok = i.filter((d) => HOST.test(d));
        if (i.length && !ok.length) return;
        if (ok.length) cond.initiatorDomains = uniq(ok);
        const e = ds.filter((d) => d[0] === '~').map((d) => puny(d.slice(1))).filter((d) => HOST.test(d));
        if (e.length) cond.excludedInitiatorDomains = uniq(e);
      } else if (['popup', 'document', 'elemhide', 'generichide', 'genericblock'].includes(name)) {
        if (!neg) flags.add(name);
      } else return;
    }
    if (regex) {
      if (!isAscii(regex) || (flags.size && !inc.length)) return;
      cond.regexFilter = regex;
      if (inc.length) cond.resourceTypes = uniq(inc);
      else if (exc.length) cond.excludedResourceTypes = uniq([...exc, 'main_frame']);
      rules.push({ priority: allow ? 2 : 1, action: { type: allow ? 'allow' : 'block' }, condition: cond });
      return;
    }
    pat = pat.startsWith('|') ? pat.replace(/\*+$/, '') : pat.replace(/^\*+|\*+$/g, '');
    const h = /^\|\|([^/^*|:]+)\^$/.exec(pat);
    let host = h ? puny(h[1]) : '';
    if (!HOST.test(host)) host = '';
    if (flags.has('popup') && host && !cond.initiatorDomains) (allow ? popupAllow : popups).add(host);
    if (allow && host) {
      if (flags.has('elemhide') || flags.has('document')) noHide.add(host);
      if (flags.has('generichide')) noGeneric.add(host);
    }
    let type = allow ? 'allow' : 'block', priority = allow ? 2 : 1, types = inc, excluded = exc;
    if (allow && flags.has('document')) {
      type = 'allowAllRequests'; priority = 3; types = ['main_frame', 'sub_frame']; excluded = [];
      delete cond.domainType;
    } else if (flags.size && !inc.length) return;
    if (types.length) cond.resourceTypes = uniq(types);
    else if (excluded.length) cond.excludedResourceTypes = uniq([...excluded, 'main_frame']);
    if (host) {
      const key = JSON.stringify([type, priority, Object.entries(cond).sort(([a], [b]) => (a < b ? -1 : 1))]);
      add(merged, key, host);
      return;
    }
    if (!isAscii(pat) || pat.startsWith('||*') || pat.includes(' ')) return;
    if (/[^|]/.test(pat)) cond.urlFilter = pat;
    else if (!cond.initiatorDomains) return;
    rules.push({ priority, action: { type }, condition: cond });
  }

  for (const text of texts) {
    const rules = [], merged = new Map();
    for (const line of new Set(text.split(/\r?\n/).map((l) => l.trim()))) {
      if (!line || line[0] === '!' || line[0] === '[' || /^#(\s|$)/.test(line)) continue;
      const m = SEPARATOR.exec(line);
      if (m && !/[/$|]/.test(line.slice(0, m.index))) cosmetic(line, m);
      else network(line.replace(HOSTS_LINE, '||$1^'), rules, merged);
    }
    for (const [key, hosts] of merged) {
      const [type, priority, cond] = JSON.parse(key);
      rules.push({ priority, action: { type }, condition: { ...Object.fromEntries(cond), requestDomains: uniq(hosts) } });
    }
    all.push(...rules);
  }

  const index = new Map(), always = [];
  for (const sel of generic) {
    if (globalExcept.has(sel)) continue;
    const token = selectorToken(sel);
    if (token) add(index, token, sel);
    else always.push(sel);
  }
  const lists = (map, drop) => Object.fromEntries(
    [...map].map(([k, v]) => [k, uniq([...v].filter((s) => !drop?.has(s)))]));
  return {
    rules: (await dropBadRegex(all)).map((r) => (boost ? { ...r, priority: r.priority + boost } : r)),
    cosmetic: {
      globalExcept: uniq(globalExcept),
      index: lists(index),
      always: always.sort(),
      specific: lists(specific, globalExcept),
      except: lists(excepts),
      noHide: uniq(noHide),
      noGeneric: uniq(noGeneric),
      popups: uniq([...popups].filter((d) => !popupAllow.has(d))),
    },
  };
}

// Chromium supports a limited regular expression syntax and at most 1000 such rules.
async function dropBadRegex(rules) {
  const checks = await Promise.all(rules.map((r) => (r.condition.regexFilter
    ? chrome.declarativeNetRequest.isRegexSupported({
      regex: r.condition.regexFilter,
      isCaseSensitive: Boolean(r.condition.isUrlFilterCaseSensitive),
    }).then((x) => x.isSupported)
    : true)));
  let left = 200; // per group
  return rules.filter((r, i) => checks[i] && (!r.condition.regexFilter || left-- > 0));
}

const MAX_LIST_SIZE = 15e6;

// core lists are also protected from truncated files and provider stub pages.
async function downloadList(url, core = true) {
  const r = await fetch(url, { cache: 'no-cache', credentials: 'omit' });
  const name = new URL(url).hostname;
  if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
  const text = await r.text();
  if (/^\s*</.test(text) || text.length > MAX_LIST_SIZE || (core && (!text.startsWith('[Adblock') || text.length < 300000))) {
    throw new Error(`${name}: unexpected content`);
  }
  return text;
}
