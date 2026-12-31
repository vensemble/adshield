// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
'use strict';
// Downloads filter lists and converts them to declarativeNetRequest rules.

// Groups match the switches in the menu.
const UBO = 'https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/';
// The repository on GitHub is gone. These are the official mirrors named by the project; the second is asked when the first fails.
const HAGEZI = 'https://gitlab.com/hagezi/mirror/-/raw/main/dns-blocklists/adblock/';
const MIRRORS = { [HAGEZI]: ['https://codeberg.org/hagezi/mirror2/raw/branch/main/dns-blocklists/adblock/'] };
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

// Optional regional lists offered in the dashboard. They are only ever turned on by the user.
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
  { lang: 'ru', name: 'AdGuard Russian', url: 'https://filters.adtidy.org/extension/chromium/filters/1.txt' },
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
  '2x2.png': '1x1.gif', '2x2-transparent.png': '1x1.gif', '32x32.png': '1x1.gif', '32x32-transparent.png': '1x1.gif', '3x2.png': '1x1.gif',
  noopjson: 'noop.json', 'noop.json': 'noop.json',
  'noopmp3-0.1s': 'noop-0.1s.mp3', 'noop-0.1s.mp3': 'noop-0.1s.mp3', 'noopmp4-1s': 'noop-1s.mp4', 'noop-1s.mp4': 'noop-1s.mp4',
  'noopvmap-1.0': 'noop-vmap1.xml', 'noop-vmap1.xml': 'noop-vmap1.xml', 'noopvast-2.0': 'noop-vast2.xml', 'noop-vast2.xml': 'noop-vast2.xml',
  'noopvast-3.0': 'noop-vast3.xml', 'noop-vast3.xml': 'noop-vast3.xml', 'noopvast-4.0': 'noop-vast4.xml', 'noop-vast4.xml': 'noop-vast4.xml',
  // From uBlock Origin. They look like the real scripts and do nothing, so players and pages that wait for them go on.
  'google-ima.js': 'google-ima.js', 'google-ima3': 'google-ima.js',
  'googletagservices_gpt.js': 'googletagservices_gpt.js', 'googletagservices.com/gpt.js': 'googletagservices_gpt.js',
  'googletagmanager_gtm.js': 'googletagmanager_gtm.js', 'googletagmanager.com/gtm.js': 'googletagmanager_gtm.js',
  'google-analytics_analytics.js': 'google-analytics_analytics.js', 'google-analytics.com/analytics.js': 'google-analytics_analytics.js',
  'googlesyndication_adsbygoogle.js': 'googlesyndication_adsbygoogle.js', 'googlesyndication.com/adsbygoogle.js': 'googlesyndication_adsbygoogle.js',
  'amazon_apstag.js': 'amazon_apstag.js', 'chartbeat.js': 'chartbeat.js', 'static.chartbeat.com/chartbeat.js': 'chartbeat.js',
  'scorecardresearch_beacon.js': 'scorecardresearch_beacon.js', 'scorecardresearch.com/beacon.js': 'scorecardresearch_beacon.js',
  'fingerprint2.js': 'fingerprint2.js', 'prebid-ads.js': 'prebid-ads.js', 'nobab2.js': 'nobab2.js',
  'nofab.js': 'nofab.js', 'fuckadblock.js-3.2.0': 'nofab.js',
};
// Trackers and ad servers themselves: they are blocked, not answered, unless a list names the sites that need an answer.
// A stand-in on every site does more harm than good. The lists have long rows of sites where it breaks something.
const TRACKERS = /^\|\|(?:[\w-]+\.)*(?:google-analytics|googletagmanager|googletagservices|doubleclick|googlesyndication|amazon-adsystem|chartbeat|scorecardresearch)\.(?:com|net)[/^]/;
// The exception: pages look for ad blockers with this one, as a script or with a request for its head alone.
const BAIT = 'googlesyndication_adsbygoogle.js';
// A stronger rule wins. "important" rules win over every exception in the lists.
const PRIORITY = { block: 1, redirect: 2, allow: 3, allowAllRequests: 4, important: 5 };
// Selectors that need a script instead of plain CSS.
const PROCEDURAL = /:(?:-abp-|has-text\(|contains\(|upward\(|matches-|xpath\(|min-text-length\(|watch-attr\(|others\(|style\(|remove|if\(|if-not\(|nth-ancestor\(|shadow\()/;
// ":has(...)" and ":not(...)" are ordinary CSS, unless one of the steps below stands inside.
const NESTED = /:(has|not|if|if-not)\(/y;
// Procedural filters that procedural.js can run. ":style()" becomes ordinary CSS.
const STEP = /:(has-text|contains|upward|nth-ancestor|matches-path|matches-css(?:-before|-after)?|matches-attr|min-text-length|xpath|style|remove-attr|remove-class)\(/y;
const ACTIONS = new Set(['remove-attr', 'remove-class']);
const UNSAFE_CSS = /url\(|image-set|[\\{}<]|\/\*/i;
const HOST = /^(?=.{3,253}$)[a-z0-9_-]+(\.[a-z0-9_-]+)+$/;
const ENDING = /^[a-z][a-z0-9-]{1,30}$/; // "to=com" stands for every address that ends in .com
// The browser has no "example.*": such a rule gets the endings that are really used by sites with changing addresses.
const ENDINGS = ('com net org info io co to tv me cc ws xyz site online club top live pro app biz se ch at be ca in eu us jp cz de fr it es nl pl pt ru ua'
  + ' co.uk com.br com.au co.jp co.in com.tr com.mx').split(' ');
const everyEnding = (d) => (/^[a-z0-9_.-]+\.\*$/.test(d) ? ENDINGS.map((e) => d.slice(0, -1) + e) : [d]);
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
const sameOptions = (list) => list.map((o) => {
  const [, not, name, value = ''] = /^(~?)([^=]*)(=.*)?$/.exec(o);
  return not + (ALIASES[name] ?? name.replace(/^from$/, 'domain')) + (/^=[^/]*\|/.test(value) ? '=' + value.slice(1).split('|').sort().join('|') : value);
}).sort().join();
const uniq = (a) => [...new Set(a)].sort();
const add = (map, key, value) => {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(value);
};

// Index of the bracket that closes the one before "from", or -1.
function closing(text, from) {
  let quote = '';
  for (let i = from, depth = 1; i < text.length; i++) {
    const c = text[i];
    if (c === '\\') i++;
    else if (quote) { if (c === quote) quote = ''; }
    else if ((c === '"' || c === "'") && text.indexOf(c, i + 1) > 0) quote = c;
    else if (c === '(') depth++;
    else if (c === ')' && --depth === 0) return i;
  }
  return -1;
}
// Leaves out what must not match: 'a:not(.b, .c) > d' -> 'a > d'.
function withoutNot(sel) {
  for (let i; (i = sel.indexOf(':not(')) >= 0;) {
    const end = closing(sel, i + 5);
    sel = sel.slice(0, i) + (end < 0 ? '' : sel.slice(end + 1));
  }
  return sel;
}

// A token the selector cannot match without: '.class', '#id', '@link domain', '<custom-tag',
// '[attribute' or '~part of a class or id'. '' means unknown: such a selector is always inserted.
function selectorToken(sel) {
  if (/:is\(|:where\(/.test(sel)) return '';
  const bare = withoutNot(sel.replace(/\[(?:"[^"]*"|'[^']*'|[^\]"'])*\]/g, ''));
  if (bare.includes(',')) return '';
  const name = /[.#](?:\\[0-9a-f]{1,6}\s?|\\.|[\w-])+/i.exec(bare)?.[0];
  if (name) {
    return name.replace(/\\([0-9a-f]{1,6})\s?|\\(.)/gi,
      (_, hex, ch) => (hex ? String.fromCodePoint(parseInt(hex, 16)) : ch));
  }
  const link = /\[href[\^*]="(?:https?:)?[/.:]*([a-z0-9-]+(?:\.[a-z0-9-]+)+)[/?"]/.exec(sel);
  if (link && !sel.includes(':not(')) return '@' + link[1];
  const tag = /^([a-z][a-z0-9]*-[a-z0-9-]*)/i.exec(bare);
  if (tag) return '<' + tag[1].toLowerCase();
  for (const [, attr, value] of withoutNot(sel).matchAll(/\[([\w-]+)(?:[\^*$~|]?="?([^"\]]*))?/g)) {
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

// 'div:has-text(Ad) > a' -> '{"steps":[["css","div"],["has-text","Ad"],["css"," > a"]],"action":"hide"}'
// 'div:style(top: 0)' -> 'div{top: 0}'. Plain selectors are returned as they are, unsupported ones as ''.
function compileSelector(sel) {
  if (!PROCEDURAL.test(sel)) return sel;
  const all = readSteps(sel, false);
  if (!all) return '';
  const { steps, action, value } = all;
  if (action === 'style') return steps.length === 1 && steps[0][0] === 'css' && !UNSAFE_CSS.test(value) ? `${steps[0][1]}{${value}}` : '';
  return JSON.stringify({ steps, action, value });
}
// inside: '' for a whole filter, 'has' for what stands in ":has(...)" and 'not' for what stands in ":not(...)".
function readSteps(sel, inside) {
  const steps = [];
  let action = 'hide', value = '', start = 0, depth = 0, quote = '';
  const css = (end) => {
    const part = sel.slice(start, end);
    if (!part.trim()) return true;
    if (PROCEDURAL.test(part) || (inside && /,/.test(withoutNot(part.replace(/\([^)]*\)|\[[^\]]*\]/g, ''))))) return false;
    const first = !steps.length && inside !== 'not';
    steps.push([first || /^[\s>+~]/.test(part) ? 'css' : 'is', part.trimEnd()]);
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
      NESTED.lastIndex = STEP.lastIndex = i;
      const nested = NESTED.exec(sel);
      const m = nested ?? STEP.exec(sel);
      if (!m) continue;
      const from = i + m[0].length, end = closingStep(sel, from, m[1]);
      if (end < 0) return null;
      const raw = sel.slice(from, end).trim();
      if (nested) {
        if (!PROCEDURAL.test(raw) && !m[1].startsWith('if')) { i = end; continue; } // ordinary CSS
        const kind = m[1] === 'has' || m[1] === 'if' ? 'if' : 'if-not';
        const inner = readSteps(raw, m[1] === 'not' ? 'not' : 'has');
        if (!css(i) || (!steps.length && !inside) || !inner || inner.action !== 'hide') return null;
        steps.push([kind, inner.steps]);
      } else {
        if (!css(i)) return null;
        const arg = raw.replace(/^(["'])(.*)\1$/, '$2');
        const name = { contains: 'has-text', 'nth-ancestor': 'upward' }[m[1]] ?? m[1];
        if (!arg || (!steps.length && !inside && name !== 'matches-path' && name !== 'xpath')) return null;
        if (name === 'style' || ACTIONS.has(name)) {
          if (inside || end !== sel.length - 1) return null;
          action = name; value = arg;
        } else steps.push([name, arg]);
      }
      i = end;
      start = end + 1;
    }
  }
  return css(sel.length) && steps.length ? { steps, action, value } : null;
}
// A pattern for a text may contain single quotation marks, as in "don't": there they do not enclose anything.
function closingStep(sel, from, name) {
  if (!/^(?:has-text|contains|matches-)/.test(name)) return closing(sel, from);
  for (let i = from, depth = 1; i < sel.length; i++) {
    if (sel[i] === '\\') i++;
    else if (sel[i] === '(') depth++;
    else if (sel[i] === ')' && --depth === 0) return i;
  }
  return -1;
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
  // "rule$badfilter" cancels the same rule in any of the lists, also when its options stand in another order.
  const cancelled = new Map(); // address -> options, sorted
  for (const lines of sources) {
    for (const line of lines) {
      if (!line.includes('badfilter')) continue;
      const m = OPTIONS.exec(line), all = m?.[1].split(',') ?? [];
      if (all.includes('badfilter')) add(cancelled, line.slice(0, m.index), sameOptions(all.filter((o) => o !== 'badfilter')));
    }
  }
  const starts = new Set([...cancelled.keys()].map((address) => address.slice(0, 9))); // almost every line is ruled out by its start
  const isCancelled = (line) => {
    if (!starts.has(line.slice(0, 9)) && !starts.has(line.slice(0, line.indexOf('$')))) return false;
    const m = OPTIONS.exec(line);
    return cancelled.get(m ? line.slice(0, m.index) : line)?.has(sameOptions(m ? m[1].split(',') : [])) ?? false;
  };
  const specific = new Map(), excepts = new Map(), globalExcept = new Set();
  const generic = new Set(), noHide = new Set(), noGeneric = new Set();
  const popups = new Set(), popupAllow = new Set(), popupRules = new Set();
  const policies = [], freePolicy = new Set(); // content security policies and the sites without them
  const all = [];
  const rejected = new Set(); // lines that are not understood or not supported
  const plain = []; // where a request is blocked without a stand-in: "@@||a.com/x.js$redirect-rule,domain=b.com"
  const regexLines = new Map(); // rule -> its line, to report regular expressions refused by the browser

  // Both functions return true if the line will have an effect.
  function cosmetic(line, m) {
    if (m[0] === '#%#') return;
    let text = modern(line.slice(m.index + m[0].length));
    // A style next to a selector: 'div {top: 0}' is the same as 'div:style(top: 0)'.
    const own = /^([^{}]+?)\s*\{\s*([^{}]+?)\s*\}$/.exec(text);
    if (own) text = /^display:\s*none\s*(?:!important)?;?$/.test(own[2]) ? own[1] : /^remove:\s*true;?$/.test(own[2]) ? own[1] : `${own[1]}:style(${own[2]})`;
    else if (m[0] === '#$#') return; // scripts of other blockers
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

  const addressOf = (pat) => pat.replace(/^\|\|/, '').replace(/[\^*|]+$/, '');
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
    let important = false, everything = false, standIn = '', ifBlocked = false, noStandIn = false;
    let where = []; // sites as they are written in the list, for what is not decided by the browser
    if (line.includes('csp') && opts.some((o) => /^csp(?:=|$)/.test(o))) return securityPolicy(pat, opts, allow);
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
        where = i;
        const ok = i.flatMap(everyEnding).filter((d) => HOST.test(d));
        if (i.length && !ok.length) return;
        if (ok.length) cond.initiatorDomains = uniq(ok);
        const e = ds.filter((d) => d[0] === '~').map((d) => puny(d.slice(1))).flatMap(everyEnding).filter((d) => HOST.test(d));
        if (e.length) cond.excludedInitiatorDomains = uniq(e);
      } else if (['popup', 'document', 'elemhide', 'generichide', 'genericblock'].includes(name)) {
        if (!neg) flags.add(name);
      } else if (name === 'important') important = true;
      else if (name === 'all') everything = true;
      else if (name.startsWith('denyallow=') || name.startsWith('to=')) {
        const ds = name.slice(name.indexOf('=') + 1).split('|');
        const no = name[0] === 'd' ? ds : ds.filter((d) => d[0] === '~').map((d) => d.slice(1));
        const yes = name[0] === 'd' ? [] : ds.filter((d) => d[0] !== '~');
        const known = (d) => HOST.test(d) || ENDING.test(d), full = (list) => list.map(puny).flatMap(everyEnding);
        if (![...full(no), ...full(yes)].every(known)) return;
        if (no.length) cond.excludedRequestDomains = uniq(full(no));
        if (yes.length) cond.requestDomains = uniq(full(yes));
      } else if (name.startsWith('method=')) {
        const ms = name.slice(7).split('|');
        if (!ms.every((x) => METHODS.has(x))) return;
        cond.requestMethods = uniq(ms);
      } else if (allow && /^redirect(?:-rule)?(?:=|$)/.test(name)) noStandIn = true;
      else if (/^redirect(?:-rule)?=/.test(name)) {
        standIn = STAND_INS[name.slice(name.indexOf('=') + 1).split(':')[0]];
        if (!standIn) return;
        ifBlocked = name[8] === '-'; // only an answer to requests that another rule blocks
      } else if (!/^_+$/.test(name)) return;
    }
    if (noStandIn) {
      if (regex || !cond.initiatorDomains) return;
      plain.push([addressOf(pat), cond.initiatorDomains]);
      return true;
    }
    if (standIn && !cond.initiatorDomains && TRACKERS.test(pat)) {
      if (standIn === BAIT) {
        if (!cond.requestMethods) {
          if (inc.includes('xmlhttprequest')) network(line.replace(/\$.*/, '$xhr,method=head,redirect=' + BAIT), rules, merged, source);
          inc.splice(0, inc.length, 'script');
        }
      } else if (ifBlocked) return true;
      else standIn = '';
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
    if (allow && where.length && /^\*?$/.test(pat) && (flags.has('generichide') || flags.has('elemhide'))) {
      // "@@*$generichide,domain=a.com|b.*"
      for (const d of where) (flags.has('elemhide') ? noHide : noGeneric).add(d);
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
      if (flags.has('popup') && (!host || cond.initiatorDomains) && notePopup(pat, cond, where, allow)) return true;
      return Boolean(host) && ((flags.has('popup') && !cond.initiatorDomains) || (allow && (flags.has('elemhide') || flags.has('generichide'))));
    }
    if (types.length) cond.resourceTypes = uniq(types);
    else if (excluded.length) cond.excludedResourceTypes = uniq([...excluded, 'main_frame']);
    if (ifBlocked) {
      const own = /^\|\|([a-z0-9_-]+(?:\.[a-z0-9_-]+)+)[/^:?]/.exec(pat)?.[1];
      if (!own) return;
      if (host) { if (cond.requestDomains) return; cond.requestDomains = [host]; } else cond.urlFilter = pat;
      rules.push({ priority: strength(type), action: makeAction(type), condition: cond, ifBlocked: own });
      return true;
    }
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

  // Pop-up tabs recognized by more than their domain. Checked by guard.js when a new tab opens.
  // One text for each: 'pattern sites other-party', '-' stands for nothing, and '@' at the start for an exception.
  function notePopup(pattern, cond, where, allow) {
    if (/\s/.test(pattern) || !isAscii(pattern) || cond.requestDomains || cond.requestMethods || cond.isUrlFilterCaseSensitive) return false;
    const any = !/[a-z0-9]{2}/i.test(pattern);
    if (any && !where.length) return false; // would close every tab
    const no = (cond.excludedInitiatorDomains ?? []).map((d) => '~' + d);
    popupRules.add(`${allow ? '@' : ''}${any ? '*' : pattern} ${[...where, ...no].join('|') || '-'} ${{ thirdParty: 3, firstParty: 1 }[cond.domainType] ?? '-'}`);
    return true;
  }
  // "$csp=...": the browser itself then stops scripts and frames that such a site does not need.
  function securityPolicy(pattern, opts, allow) {
    const host = /^\|\|([^/^*|:]+)\^?$/.exec(pattern)?.[1];
    let value = '', sites = host ? [puny(host)] : [], frames = false;
    for (const o of opts) {
      if (o.startsWith('csp')) value = o.slice(4);
      else if (/^(?:domain|from|to)=/.test(o)) {
        const ds = o.slice(o.indexOf('=') + 1).split('|');
        if (host || ds.some((d) => d[0] === '~')) return;
        sites = ds.map(puny).flatMap(everyEnding);
      } else if (o === 'subdocument' || o === 'frame') frames = true;
      else if (o !== 'document' && o !== 'doc') return;
    }
    if (!sites.length || !sites.every((d) => HOST.test(d)) || !/^\*?$|^\|\|/.test(pattern)) return;
    if (allow) { sites.forEach((d) => freePolicy.add(d)); return true; }
    // Reports would be sent to a server, and only these directives take rights away without side effects.
    if (!/^(?:(?:script|child|frame|worker|connect|img|media|object|default)-src|sandbox)\b/.test(value) || /report-/.test(value)) return;
    policies.push({ value, sites, resourceTypes: frames ? ['sub_frame'] : ['main_frame', 'sub_frame'] });
    return true;
  }

  let n = 0;
  for (const lines of sources) {
    const rules = [], merged = new Map(), whole = new Set();
    for (const line of lines) {
      if (++n % 200 === 0) await breathe();
      // Nine lines of ten only name a domain, "||example.com^": they need none of the steps below.
      if (line.startsWith('||') && line.endsWith('^') && HOST.test(line.slice(2, -1))) {
        if (!skipped.has(line) && !cancelled.get(line)?.has('')) whole.add(line.slice(2, -1));
        continue;
      }
      if (line.startsWith('||') && line.endsWith('^$popup') && HOST.test(line.slice(2, -7))) {
        if (!skipped.has(line) && !cancelled.get(line.slice(0, -6))?.has('popup')) popups.add(line.slice(2, -7));
        continue;
      }
      if (!line || skipped.has(line) || line[0] === '!' || line[0] === '[' || /^#(\s|$)/.test(line)) continue;
      if (cancelled.size && line[0] !== '#' && isCancelled(line)) continue;
      const m = SEPARATOR.exec(line);
      const used = m && line[0] === '/' ? false // rules for sites matched by a regular expression
        : m && !/[/$|]/.test(line.slice(0, m.index)) ? cosmetic(line, m)
          : network(line.replace(HOSTS_LINE, '||$1^'), rules, merged, line);
      if (!used) rejected.add(line);
    }
    if (whole.size) {
      const key = ruleKey({ type: 'block' }, PRIORITY.block, {});
      if (merged.has(key)) for (const d of merged.get(key)) whole.add(d);
      merged.set(key, whole);
    }
    for (const [key, hosts] of merged) {
      const [action, priority, cond] = JSON.parse(key);
      rules.push({ priority, action, condition: { ...Object.fromEntries(cond), requestDomains: uniq(hosts) } });
    }
    for (const rule of rules) all.push(rule);
  }
  for (const { value, sites, resourceTypes } of policies) {
    const requestDomains = uniq(sites.filter((d) => !freePolicy.has(d)));
    if (requestDomains.length) all.push({
      priority: PRIORITY.block,
      action: { type: 'modifyHeaders', responseHeaders: [{ header: 'content-security-policy', operation: 'append', value }] },
      condition: { requestDomains, resourceTypes },
    });
  }

  for (const { action, condition: c } of plain.length ? all : []) {
    if (action.type !== 'redirect' || c.initiatorDomains) continue;
    const address = c.urlFilter && addressOf(c.urlFilter);
    for (const [free, sites] of plain) {
      if (!free && (!c.urlFilter || (c.urlFilter.startsWith('||') && !TRACKERS.test(c.urlFilter)))) continue; // "*": only rules for many sites
      if (address ? address.startsWith(free) || free.startsWith(address) : c.requestDomains?.includes(free)) {
        c.excludedInitiatorDomains = uniq([...(c.excludedInitiatorDomains ?? []), ...sites]);
      }
    }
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
  for (const rule of good) regexLines.delete(rule);
  const compact = await compactRules(good);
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
      popupRules: uniq(popupRules),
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
async function compactRules(all) {
  const blocked = new Set(); // domains that are blocked for every site: only there a stand-in cannot do harm
  for (const { action, condition: c } of all) {
    if (action.type === 'block' && c.requestDomains && Object.keys(c).every((k) => k === 'requestDomains' || k === 'domainType')) for (const d of c.requestDomains) blocked.add(d);
  }
  const rules = all.filter((r) => !r.ifBlocked || covered(r.ifBlocked, blocked)).map(({ ifBlocked, ...rule }) => rule);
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
// from time to time: a missing one gives an empty text, and updateLists() decides what to do without it.
const downloadGroup = (group) => Promise.all(LIST_URLS[group].map((url, i) => downloadList(url, true, i > 0)));
const missingLists = (group, texts) => LIST_URLS[group].filter((url, i) => !texts[i]).map((url) => url.split('/').pop());

// The same list from its other addresses, if there are any. The last failure counts.
async function fetchFromMirrors(url, optional) {
  const from = Object.keys(MIRRORS).find((start) => url.startsWith(start));
  const addresses = [url, ...(from ? MIRRORS[from].map((start) => start + url.slice(from.length)) : [])];
  let failure;
  for (const address of addresses) {
    try {
      const text = await fetchText(address, optional);
      if (text) return text;
    } catch (e) { failure = e; }
  }
  if (failure) throw failure;
  return '';
}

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
  const main = await fetchFromMirrors(url, optional);
  if (!main && optional) return '';
  if (core && (!/^[[!]/.test(main) || main.length < (optional ? 10000 : 300000))) throw new Error(`${new URL(url).hostname}: unexpected content`);
  const text = await withParts(main, url, core);
  // Every domain of this list is also a target of pop-up tabs.
  return url === POPUP_LIST ? text.replace(/^\|\|[^$\s]+\^$/gm, (rule) => `${rule}\n${rule}$popup`) : text;
}
