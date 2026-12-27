// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
'use strict';
// Downloads filter lists and converts them to declarativeNetRequest rules.

// Groups match the switches in the menu.
const UBO = 'https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/';
const HAGEZI = 'https://raw.githubusercontent.com/hagezi/dns-blocklists/main/adblock/';
const POPUP_LIST = HAGEZI + 'popupads.txt';
const LIST_URLS = {
  ads: [
    'https://easylist.to/easylist/easylist.txt',
    ...['filters', 'quick-fixes', 'unbreak'].map((n) => `${UBO}${n}.txt`), // "filters" includes a file for every year
    POPUP_LIST,
    'filters/adshield.txt', // our own additions, shipped with the extension
  ],
  privacy: ['https://easylist.to/easylist/easyprivacy.txt', HAGEZI + 'pro.plus.mini.txt', UBO + 'privacy.txt', UBO + 'badware.txt'],
  cookies: ['https://secure.fanboy.co.nz/fanboy-cookiemonster.txt', UBO + 'annoyances-cookies.txt'],
  annoyances: ['https://secure.fanboy.co.nz/fanboy-annoyance.txt', UBO + 'annoyances-others.txt'],
};

// Optional regional lists offered in the dashboard.
const ABP = 'https://easylist-downloads.adblockplus.org/';
const GITHUB = 'https://raw.githubusercontent.com/';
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
  { lang: 'uk', name: 'Ukrainian Ad Filter', url: GITHUB + 'ukrainianfilters/lists/main/ads/ads.txt' },
  { lang: 'cs', name: 'EasyList Czech and Slovak', url: GITHUB + 'tomasko126/easylistczechandslovak/master/filters.txt' },
  { lang: 'hu', name: 'hufilter', url: GITHUB + 'hufilter/hufilter/gh-pages/hufilter-ublock.txt' },
  { lang: 'ro', name: 'ROad-Block Light', url: GITHUB + 'tcptomato/ROad-Block/master/road-block-filters-light.txt' },
  { lang: 'lt', name: 'EasyList Lithuania', url: GITHUB + 'EasyList-Lithuania/easylist_lithuania/master/easylistlithuania.txt' },
  { lang: 'no', name: 'Dandelion Sprout Nordic', url: GITHUB + 'DandelionSprout/adfilt/master/NorwegianList.txt' }, // also Danish, Icelandic and others
  { lang: 'el', name: 'Greek AdBlock Filter', url: 'https://www.void.gr/kargig/void-gr-filters.txt' },
  { lang: 'ar', name: 'Liste AR', url: ABP + 'Liste_AR.txt' },
  { lang: 'he', name: 'EasyList Hebrew', url: GITHUB + 'easylist/EasyListHebrew/master/EasyListHebrew.txt' },
  { lang: 'id', name: 'ABPindo', url: GITHUB + 'ABPindo/indonesianadblockrules/master/subscriptions/abpindo.txt' },
  { lang: 'vi', name: 'ABPVN', url: GITHUB + 'abpvn/abpvn/master/filter/abpvn.txt' },
  { lang: 'ko', name: 'List-KR', url: 'https://cdn.jsdelivr.net/npm/@list-kr/filterslists@latest/dist/filterslist-uBlockOrigin-classic.txt' },
];

const TYPES = {
  script: 'script', image: 'image', stylesheet: 'stylesheet', xmlhttprequest: 'xmlhttprequest',
  subdocument: 'sub_frame', object: 'object', media: 'media', font: 'font',
  websocket: 'websocket', ping: 'ping', other: 'other',
};
// Short option names used by uBlock Origin lists.
const ALIASES = {
  css: 'stylesheet', frame: 'subdocument', xhr: 'xmlhttprequest', beacon: 'ping', doc: 'document',
  ehide: 'elemhide', ghide: 'generichide', popunder: 'popup', '3p': 'third-party',
};
const METHODS = new Set(['connect', 'delete', 'get', 'head', 'options', 'patch', 'post', 'put']);
// Harmless stand-ins: the page gets an empty file instead of an error, so fewer sites notice the blocker.
const STAND_INS = {
  noopjs: 'noop.js', 'noop.js': 'noop.js', noopcss: 'noop.css', 'noop.css': 'noop.css', nooptext: 'noop.txt', 'noop.txt': 'noop.txt',
  empty: 'noop.txt', noopframe: 'noop.html', 'noop.html': 'noop.html', '1x1.gif': '1x1.gif', '1x1-transparent.gif': '1x1.gif',
  'ad_status.js': 'ad_status.js', // our own: for the player of YouTube
  '2x2.png': '1x1.gif', '2x2-transparent.png': '1x1.gif',
};
// A stronger rule wins. "important" rules win over every exception in the lists.
const PRIORITY = { block: 1, redirect: 2, allow: 3, allowAllRequests: 4, important: 5 };
// Selectors that need a script instead of plain CSS.
const PROCEDURAL = /:(?:-abp-|has-text\(|contains\(|upward\(|matches-|xpath\(|min-text-length\(|watch-attr\(|others\(|style\(|remove|if\(|if-not\(|nth-ancestor\(|shadow\()/;
// Procedural filters that procedural.js can run. ":style()" becomes ordinary CSS.
const STEP = /:(has-text|contains|upward|matches-path|min-text-length|style|remove-attr|remove-class)\(/y;
const ACTIONS = new Set(['remove-attr', 'remove-class']);
const UNSAFE_CSS = /url\(|image-set|[\\{}<]|\/\*/i;
const HOST = /^(?=.{3,253}$)[a-z0-9_-]+(\.[a-z0-9_-]+)+$/;
const HOSTS_LINE = /^(?:0\.0\.0\.0|127\.0\.0\.1)\s+([\w.-]+)(?:\s*#.*)?$/; // hosts file format
const SEPARATOR = /#@#|#\?#|#\$#|#%#|##/;
const OPTIONS = /\$(~?[a-z0-9_][a-z0-9_-]*(?:=[^$]*)?(?:,.*)?)$/;
// Found on almost any page, so content.js does not report them.
const COMMON_ATTRS = new Set(['href', 'src', 'style', 'title', 'alt', 'width', 'height', 'type', 'name', 'target', 'rel']);
const isAscii = (s) => /^[\x00-\x7f]*$/.test(s);

function puny(d) {
  d = d.trim().toLowerCase().replace(/^\.+|\.+$/g, '');
  if (isAscii(d)) return d;
  try { return new URL('http://' + d).hostname; } catch { return ''; }
}
// The same text for rules that differ only in their domains.
const ruleKey = (action, priority, cond) => JSON.stringify([action, priority, Object.entries(cond).sort(([a], [b]) => (a < b ? -1 : 1))]);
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

// Older ways to write the same selector.
const modern = (sel) => sel.trim().replaceAll(':-abp-has(', ':has(').replaceAll(':-abp-contains(', ':has-text(').replace(/:remove\(\)$/, '');

// Index of the bracket that closes the one before "from", or -1.
function closing(text, from) {
  for (let i = from, depth = 1; i < text.length; i++) {
    if (text[i] === '\\') i++;
    else if (text[i] === '(') depth++;
    else if (text[i] === ')' && --depth === 0) return i;
  }
  return -1;
}
// 'div:has-text(Ad) > a' -> '{"steps":[["css","div"],["has-text","Ad"],["css"," > a"]],"action":"hide"}'
// 'div:style(top: 0)' -> 'div{top: 0}'. Plain selectors are returned as they are, unsupported ones as ''.
function compileSelector(sel) {
  if (!PROCEDURAL.test(sel)) return sel;
  const steps = [];
  let action = 'hide', value = '', start = 0, depth = 0, quote = '';
  const css = (end) => {
    const part = sel.slice(start, end);
    if (!part.trim()) return true;
    if (PROCEDURAL.test(part)) return false;
    steps.push([!steps.length || /^[\s>+~]/.test(part) ? 'css' : 'is', part.trimEnd()]);
    return true;
  };
  for (let i = 0; i < sel.length; i++) {
    const c = sel[i];
    if (c === '\\') i++;
    else if (quote) { if (c === quote) quote = ''; }
    else if (c === '"' || c === "'") quote = c;
    else if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth--;
    else if (c === ':' && depth === 0) {
      STEP.lastIndex = i;
      const m = STEP.exec(sel);
      if (!m) continue;
      const end = closing(sel, STEP.lastIndex);
      if (end < 0 || !css(i)) return '';
      const arg = sel.slice(STEP.lastIndex, end).trim().replace(/^(["'])(.*)\1$/, '$2');
      const name = m[1] === 'contains' ? 'has-text' : m[1];
      if (!arg || (!steps.length && name !== 'matches-path')) return '';
      if (name === 'style') {
        const plain = steps.length === 1 && steps[0][0] === 'css' && end === sel.length - 1;
        return plain && !UNSAFE_CSS.test(arg) ? `${steps[0][1]}{${arg}}` : '';
      }
      if (ACTIONS.has(name)) {
        if (end !== sel.length - 1) return '';
        action = name; value = arg;
      } else steps.push([name, arg]);
      i = end;
      start = end + 1;
    }
  }
  return css(sel.length) && steps.length ? JSON.stringify({ steps, action, value }) : '';
}

// Lists may contain parts for particular browsers: !#if env_chromium ... !#else ... !#endif
const TRUE_HERE = new Set(['env_chromium', 'env_mv3', 'ext_ublock', 'ext_ubol']);
function preprocess(text) {
  if (!text.includes('!#if')) return text;
  const holds = (expression) => expression.replace(/[()\s]/g, '').split('||')
    .some((all) => all.split('&&').every((t) => (t[0] === '!' ? !TRUE_HERE.has(t.slice(1)) : TRUE_HERE.has(t))));
  const stack = [], out = [];
  for (const line of text.split('\n')) {
    if (line.startsWith('!#if ')) stack.push(holds(line.slice(5)));
    else if (line.startsWith('!#else')) stack.push(!stack.pop());
    else if (line.startsWith('!#endif')) stack.pop();
    else if (stack.every(Boolean)) out.push(line);
  }
  return out.join('\n');
}
// Lists may also be split into several files: "!#include part.txt" names one that lies next to the list.
const INCLUDE = /^!#include\s+(\S+)\s*$/;
const MAX_PARTS = 40;
async function withParts(text, url, core) {
  if (!text.includes('!#include')) return text;
  const folder = new URL('.', url).href, seen = new Set([url]);
  async function read(part, from) {
    let address = '';
    try { address = new URL(part, from).href; } catch { /* not an address */ }
    if (!address.startsWith(folder) || seen.has(address) || seen.size > MAX_PARTS) return '';
    seen.add(address);
    try {
      return await expand(await fetchText(address, true), address);
    } catch (e) {
      if (core) throw e; // the copy downloaded earlier is better than half a list
      return '';
    }
  }
  const expand = async (body, from) => (await Promise.all(preprocess(body).split('\n').map((line) => {
    const part = INCLUDE.exec(line)?.[1];
    return part ? read(part, from) : line;
  }))).join('\n');
  return expand(text, url);
}
const linesOf = (text) => new Set(preprocess(text).split(/\r?\n/).map((l) => l.trim()));

// Long work is done in short pieces, so that pages opened meanwhile get their answers at once.
const PIECE_MS = 12;
let pieceEnd = 0;
async function breathe() {
  if (performance.now() < pieceEnd) return;
  await new Promise((r) => setTimeout(r));
  pieceEnd = performance.now() + PIECE_MS;
}

// boost raises the priority of all rules, so the user's filters win over the lists.
// Lines that also occur in the texts of skip are left out.
async function convertLists(texts, boost = 0, skip = []) {
  const sources = [];
  for (const text of texts) {
    await breathe();
    sources.push(linesOf(text));
  }
  const skipped = new Set((skip ?? []).flatMap((t) => [...linesOf(t)]));
  // "rule$badfilter" cancels the same rule in any of the lists.
  for (const lines of sources) {
    for (const line of lines) if (line.endsWith('badfilter')) skipped.add(line.replace(/[$,]badfilter$/, ''));
  }
  const specific = new Map(), excepts = new Map(), globalExcept = new Set();
  const generic = new Set(), noHide = new Set(), noGeneric = new Set();
  const popups = new Set(), popupAllow = new Set();
  const all = [];
  const rejected = new Set(); // lines that are not understood or not supported
  const regexLines = new Map(); // rule -> its line, to report regular expressions refused by the browser

  // Both functions return true if the line will have an effect.
  function cosmetic(line, m) {
    if (m[0] === '#$#' || m[0] === '#%#') return;
    const text = modern(line.slice(m.index + m[0].length));
    if (!text || /^(?:\+js|\^|script:)/.test(text) || (/[{}]|\/\*/.test(text) && !PROCEDURAL.test(text))) return;
    const sel = compileSelector(text);
    if (!sel) return;
    const doms = line.slice(0, m.index).split(',').filter((d) => d && d !== '*');
    const inc = doms.filter((d) => d[0] !== '~').map(puny);
    const exc = doms.filter((d) => d[0] === '~').map((d) => puny(d.slice(1)));
    if (m[0] === '#@#') {
      inc.filter(Boolean).forEach((d) => add(excepts, d, sel));
      if (!inc.length) globalExcept.add(sel);
      return true;
    }
    exc.filter(Boolean).forEach((d) => add(excepts, d, sel));
    if (!inc.length && sel[0] !== '{') generic.add(sel); // a script on every site would be too slow
    inc.filter(Boolean).forEach((d) => add(specific, d, sel));
    return inc.length ? inc.some(Boolean) : sel[0] !== '{';
  }

  function network(line, rules, merged, source) {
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
    let important = false, everything = false, standIn = '';
    for (const o of opts) {
      let neg = o.startsWith('~'), name = o.replace(/^~+/, '');
      name = ALIASES[name] ?? name.replace(/^from=/, 'domain=');
      if (name === '1p' || name === 'first-party') { name = 'third-party'; neg = !neg; }
      if (Object.hasOwn(TYPES, name)) (neg ? exc : inc).push(TYPES[name]);
      else if (name === 'third-party') cond.domainType = neg ? 'firstParty' : 'thirdParty';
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
      } else if (name === 'important') important = true;
      else if (name === 'all') everything = true;
      else if (name.startsWith('denyallow=') || name.startsWith('to=')) {
        const ds = name.slice(name.indexOf('=') + 1).split('|');
        const no = name[0] === 'd' ? ds : ds.filter((d) => d[0] === '~').map((d) => d.slice(1));
        const yes = name[0] === 'd' ? [] : ds.filter((d) => d[0] !== '~');
        if (![...no, ...yes].every((d) => HOST.test(puny(d)))) return;
        if (no.length) cond.excludedRequestDomains = uniq(no.map(puny));
        if (yes.length) cond.requestDomains = uniq(yes.map(puny));
      } else if (name.startsWith('method=')) {
        const ms = name.slice(7).split('|');
        if (!ms.every((x) => METHODS.has(x))) return;
        cond.requestMethods = uniq(ms);
      } else if (name.startsWith('redirect=')) {
        standIn = STAND_INS[name.slice(9).split(':')[0]];
        if (!standIn || allow) return;
      } else if (!/^_+$/.test(name)) return;
    }
    if (everything && !allow) { inc.push(...Object.values(TYPES), 'main_frame'); flags.add('popup'); }
    // Blocking a whole page is used against scam and malware sites.
    if (flags.has('document') && !allow) inc.push('main_frame');
    const kind = allow ? 'allow' : standIn ? 'redirect' : 'block';
    const makeAction = (type) => (type === 'redirect' ? { type, redirect: { extensionPath: '/noop/' + standIn } } : { type });
    const strength = (type) => (important ? PRIORITY.important + (type === 'redirect' ? 1 : 0) : PRIORITY[type]);
    if (regex) {
      if (!isAscii(regex) || (flags.size && !inc.length)) return;
      cond.regexFilter = regex;
      if (inc.length) cond.resourceTypes = uniq(inc);
      else if (exc.length) cond.excludedResourceTypes = uniq([...exc, 'main_frame']);
      const rule = { priority: strength(kind), action: makeAction(kind), condition: cond };
      rules.push(rule);
      regexLines.set(rule, source);
      return true;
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
    let type = kind, types = inc, excluded = exc;
    if (allow && flags.has('document')) {
      type = 'allowAllRequests'; types = ['main_frame', 'sub_frame']; excluded = [];
      delete cond.domainType;
    } else if (flags.size && !inc.length) {
      // Not a network rule, but it may have been noted above.
      return Boolean(host) && ((flags.has('popup') && !cond.initiatorDomains) || (allow && (flags.has('elemhide') || flags.has('generichide'))));
    }
    if (types.length) cond.resourceTypes = uniq(types);
    else if (excluded.length) cond.excludedResourceTypes = uniq([...excluded, 'main_frame']);
    if (host) {
      if (cond.requestDomains) return;
      const key = ruleKey(makeAction(type), strength(type), cond);
      add(merged, key, host);
      return true;
    }
    if (!isAscii(pat) || pat.startsWith('||*') || pat.includes(' ')) return;
    if (/[^|]/.test(pat)) cond.urlFilter = pat;
    else if (!cond.initiatorDomains) return;
    rules.push({ priority: strength(type), action: makeAction(type), condition: cond });
    return true;
  }

  let n = 0;
  for (const lines of sources) {
    const rules = [], merged = new Map();
    for (const line of lines) {
      if (++n % 200 === 0) await breathe();
      if (!line || skipped.has(line) || line[0] === '!' || line[0] === '[' || /^#(\s|$)/.test(line)) continue;
      const m = SEPARATOR.exec(line);
      const used = m && line[0] === '/' ? false // rules for sites matched by a regular expression
        : m && !/[/$|]/.test(line.slice(0, m.index)) ? cosmetic(line, m)
          : network(line.replace(HOSTS_LINE, '||$1^'), rules, merged, line);
      if (!used) rejected.add(line);
    }
    for (const [key, hosts] of merged) {
      const [action, priority, cond] = JSON.parse(key);
      rules.push({ priority, action, condition: { ...Object.fromEntries(cond), requestDomains: uniq(hosts) } });
    }
    for (const rule of rules) all.push(rule);
  }

  await breathe();
  const index = new Map(), always = [];
  for (const sel of generic) {
    if (globalExcept.has(sel)) continue;
    const token = selectorToken(sel.replace(/\{[^{}]*\}$/, ''));
    if (token) add(index, token, sel);
    else always.push(sel);
  }
  // A subdomain is not needed next to its parent, unless an exception has removed that parent.
  const popupHosts = new Set([...popups].filter((d) => !popupAllow.has(d)));
  const lists = (map, drop) => Object.fromEntries(
    [...map].map(([k, v]) => [k, uniq([...v].filter((s) => !drop?.has(s)))]));
  const good = await dropBadRegex(all);
  const compact = await compactRules(good);
  for (const rule of good) regexLines.delete(rule);
  for (const line of regexLines.values()) rejected.add(line);
  return {
    rejected,
    rules: compact.map((r) => (boost ? { ...r, priority: r.priority + boost } : r)),
    cosmetic: {
      globalExcept: uniq(globalExcept),
      index: lists(index),
      always: always.sort(),
      specific: lists(specific, globalExcept),
      except: lists(excepts),
      noHide: uniq(noHide),
      noGeneric: uniq(noGeneric),
      popups: uniq([...popupHosts].filter((d) => !parentIn(d, popupHosts))),
    },
  };
}

// Is a parent of this domain in the set? A rule for example.com also covers a.example.com.
function parentIn(host, set) {
  for (let i = host.indexOf('.'); i >= 0; i = host.indexOf('.', i + 1)) if (set.has(host.slice(i + 1))) return true;
  return false;
}
const covered = (host, set) => set.has(host) || parentIn(host, set);

// Different lists name the same domains. The result blocks exactly the same requests with fewer rules:
// - rules that differ only in their domains become one, without repeated domains and subdomains
// - rules for a part of a domain are dropped when the whole domain is blocked anyway
// - rules that differ only in the sites they work on become one
async function compactRules(rules) {
  const single = [], merged = new Map();
  for (const rule of rules) {
    const { requestDomains, ...cond } = rule.condition;
    if (!requestDomains) { single.push(rule); continue; }
    const key = ruleKey(rule.action, rule.priority, cond);
    if (!merged.has(key)) merged.set(key, { rule, cond, hosts: new Set() });
    for (const d of requestDomains) merged.get(key).hosts.add(d);
    await breathe();
  }
  const whole = new Map(); // priority -> domains that are blocked without any conditions
  for (const { rule, cond, hosts } of merged.values()) {
    if (rule.action.type === 'block' && !Object.keys(cond).length) whole.set(rule.priority, hosts);
  }
  // Rules without conditions never apply to pages themselves, only to what pages load.
  const useless = (rule, host) => rule.action.type === 'block' && whole.has(rule.priority) && covered(host, whole.get(rule.priority))
    && !rule.condition.resourceTypes?.includes('main_frame')
    && (!rule.condition.excludedResourceTypes || rule.condition.excludedResourceTypes.includes('main_frame'));
  const out = [];
  for (const { rule, cond, hosts } of merged.values()) {
    const keep = [...hosts].filter((d) => !parentIn(d, hosts) && !(Object.keys(cond).length && useless(rule, d)));
    await breathe();
    if (keep.length) out.push({ ...rule, condition: { ...cond, requestDomains: keep.sort() } });
    await breathe();
  }
  for (const rule of single) {
    const host = /^\|\|([a-z0-9_-]+(?:\.[a-z0-9_-]+)+)[/^:?]/.exec(rule.condition.urlFilter ?? '')?.[1];
    if (!host || !useless(rule, host)) out.push(rule);
  }
  return joinSites(out);
}
async function joinSites(rules) {
  const joined = new Map();
  for (const rule of rules) {
    const { initiatorDomains, ...cond } = rule.condition;
    await breathe();
    // Rules with thousands of domains are never repeated: comparing them would only take time.
    const key = initiatorDomains && !(cond.requestDomains?.length > 1000) ? ruleKey(rule.action, rule.priority, cond) : rule;
    if (joined.has(key)) joined.get(key).push(rule); else joined.set(key, [rule]);
  }
  return [...joined.values()].map(([rule, ...more]) => (more.length
    ? { ...rule, condition: { ...rule.condition, initiatorDomains: uniq([rule, ...more].flatMap((r) => r.condition.initiatorDomains)) } } : rule));
}

// Chromium supports a limited regular expression syntax and at most 1000 such rules.
async function dropBadRegex(rules) {
  const checks = await Promise.all(rules.map((r) => (r.condition.regexFilter
    ? chrome.declarativeNetRequest.isRegexSupported({
      regex: r.condition.regexFilter,
      isCaseSensitive: Boolean(r.condition.isUrlFilterCaseSensitive),
    }).then((x) => x.isSupported)
    : true)));
  let left = 160; // per group
  return rules.filter((r, i) => checks[i] && (!r.condition.regexFilter || left-- > 0));
}

const MAX_LIST_SIZE = 15e6;

// The first list of a group is required. Smaller lists are split and renamed by their authors
// from time to time: a missing one is skipped, so that it cannot hold back the others for good.
const downloadGroup = (group) => Promise.all(LIST_URLS[group].map((url, i) => downloadList(url, true, i > 0)));

async function fetchText(url, optional) {
  const r = await fetch(url, { cache: 'no-cache', credentials: 'omit' });
  const name = new URL(url).hostname;
  if (optional && r.status === 404) return '';
  if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
  const text = await r.text();
  if (/^\s*</.test(text) || text.length > MAX_LIST_SIZE) throw new Error(`${name}: unexpected content`);
  return text;
}

// Core lists are also protected from truncated files and provider stub pages.
async function downloadList(url, core = true, optional = false) {
  if (!url.includes(':')) return (await fetch(chrome.runtime.getURL(url))).text();
  const main = await fetchText(url, optional);
  if (!main && optional) return '';
  if (core && (!/^[[!]/.test(main) || main.length < (optional ? 10000 : 300000))) throw new Error(`${new URL(url).hostname}: unexpected content`);
  const text = await withParts(main, url, core);
  // Every domain of this list is also a target of pop-up tabs.
  return url === POPUP_LIST ? text.replace(/^\|\|[^$\s]+\^$/gm, (rule) => `${rule}\n${rule}$popup`) : text;
}
