// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
'use strict';
// Protection from pop-up chains, tab swapping and redirect chains. Part of the service worker.
// Links that the user really clicked are reported by content.js; everything else was opened by a script.

const CLICK_MS = 1500; // a click and what it caused
const CHAIN_MS = 10000; // how long an opened tab is watched for redirects
const CHAIN_SITES = 3; // different sites in a row without a single click
const SIGN_IN = /\b(?:oauth\d?|openid|authori[sz]e|auth|login|signin|sso|saml|pay|payment|checkout|3ds\w*|captcha)\b/i;

const tabState = new Map(); // tabId -> { links, opens, url, opened }
function stateOf(tabId) {
  let s = tabState.get(tabId);
  if (!s) tabState.set(tabId, s = { links: [], opens: [], url: '', opened: null });
  return s;
}
// The worker forgets everything when it sleeps: then the browser knows the address of the open page.
async function pageOf(tabId) {
  const url = stateOf(tabId).url || (await chrome.tabs.get(tabId).catch(() => null))?.url || '';
  return /^https?:/.test(url) ? url : '';
}
const recent = (list, now) => list.filter((x) => now - x.time < CLICK_MS);
const bare = (url) => url.replace(/#.*$/, '');

// a.shop.example.co.uk -> example.co.uk
function siteOf(host) {
  const p = host.split('.');
  if (/^[\d.]+$/.test(host) || p.length < 3) return host;
  return p.slice(p.at(-1).length === 2 && p.at(-2).length <= 3 ? -3 : -2).join('.');
}
const sameSite = (a, b) => siteOf(hostOf(a)) === siteOf(hostOf(b));

async function guarded(pageUrl) {
  const { enabled, sites, groups } = await getSettings();
  return enabled && groups.ads && !isAllowed(hostOf(pageUrl), sites);
}

function countClosed() {
  later(async () => {
    const stats = await loadStats();
    stats.total++;
    stats.days[dayKey()] = (stats.days[dayKey()] ?? 0) + 1;
    await chrome.storage.local.set({ stats });
  });
}
async function closeTab(tabId) {
  await chrome.tabs.remove(tabId);
  countClosed();
}

// ---------- Pop-up tabs recognized by their address and the site that opened them ----------

// 'pattern sites party' from the lists. '||' stands for the start of a domain, '^' for a separator and '*' for anything.
function tabPattern(text) {
  if (text === '*') return /^/;
  if (/^\/.+\/$/.test(text)) return new RegExp(text.slice(1, -1), 'i');
  const start = text.startsWith('||') ? '^https?://(?:[^/?#]*\\.)?' : text[0] === '|' ? '^' : '';
  const end = text.length > 1 && text.endsWith('|') ? '$' : '';
  const body = text.slice(start ? (text[1] === '|' ? 2 : 1) : 0, end ? -1 : undefined);
  return new RegExp(start + body.replace(/[.+?${}()|[\]\\]/g, '\\$&').replaceAll('*', '.*').replaceAll('^', '(?:[^\\w.%-]|$)') + end, 'i');
}
function readTabRules(lines) {
  const rules = [];
  for (const line of lines) {
    const [text, sites, party] = line.split(' '), allow = text[0] === '@';
    const all = sites === '-' ? [] : sites.split('|');
    // The pattern becomes a regular expression only when a rule for this site is really needed.
    rules.push({ allow, text: allow ? text.slice(1) : text, on: all.filter((d) => d[0] !== '~'), not: all.filter((d) => d[0] === '~').map((d) => d.slice(1)), party });
  }
  return rules;
}
function matchesTabRule(rules, url, opener) {
  const keys = new Set(hostKeys(opener)), same = siteOf(hostOf(url)) === siteOf(opener);
  if (same) return false; // sites open their own pages in new tabs all the time
  let hit = false;
  for (const r of rules) {
    if ((hit && !r.allow) || r.party === '1' || (r.on.length && !r.on.some((d) => keys.has(d))) || r.not.some((d) => keys.has(d))) continue;
    try { r.pattern ??= tabPattern(r.text); } catch { r.pattern = /$^/; }
    if (!r.pattern.test(url)) continue;
    if (r.allow) return false;
    hit = true;
  }
  return hit;
}

// Message from content.js: the user clicked a link; followed = the page let the link work.
function noteLink(tabId, url, followed) {
  const s = stateOf(tabId), now = Date.now();
  s.links = [...recent(s.links, now), { url: bare(url), followed, time: now }];
}

// One click may open one tab. A second one, or one next to a working link, is an ad.
async function judgeOpened(sourceId, open) {
  const from = await open.from;
  // Some pages open the ad on mouse down, before the click is complete: wait for the report.
  await new Promise((r) => setTimeout(r, 350));
  const s = stateOf(sourceId);
  const near = (x) => Math.abs(x.time - open.time) < CLICK_MS;
  const byUser = (x) => s.links.some((l) => l.url === bare(x.url) && Math.abs(l.time - x.time) < CLICK_MS);
  if (byUser(open) || !from || sameSite(open.url, from) || !/^https?:/.test(open.url)) return;
  const besideLink = s.links.some((l) => l.followed && near(l));
  const second = s.opens.some((o) => o !== open && o.time <= open.time && s.opens.indexOf(o) < s.opens.indexOf(open) && near(o));
  if ((besideLink || second) && await guarded(from)) await closeTab(open.tabId);
}

// Asked while the old page is still there: did the user touch it in the last seconds?
async function askIfIdle(tabId, host) {
  if (!await isAdHost(host)) return false;
  const [r] = await chrome.scripting.executeScript({ target: { tabId }, func: () => navigator.userActivation.isActive, injectImmediately: true });
  return r?.result === false;
}
// The page sent the visitor to an ad address without any click: go back, but never in a loop.
async function returnFromAd(tabId, s, leaving) {
  const before = await leaving.from;
  await leaving.done;
  if (!before || !await leaving.idle || Date.now() - (s.returned ?? 0) < CHAIN_MS || !await guarded(before)) return;
  s.returned = Date.now();
  await chrome.tabs.update(tabId, { url: before });
  countClosed();
}

chrome.webNavigation.onCreatedNavigationTarget.addListener((d) => {
  const s = stateOf(d.sourceTabId), now = Date.now();
  const open = { tabId: d.tabId, url: d.url, from: pageOf(d.sourceTabId), time: now };
  s.opens = [...recent(s.opens, now), open];
  stateOf(d.tabId).opened = { source: d.sourceTabId, url: d.url, from: open.from, time: now, sites: new Set(), trusted: SIGN_IN.test(d.url) };
  judgeOpened(d.sourceTabId, open).catch(() => {});
});

chrome.webNavigation.onBeforeNavigate.addListener((d) => {
  if (!isMainPage(d) || !/^https?:/.test(d.url)) return;
  const s = stateOf(d.tabId);
  s.leaving = { from: pageOf(d.tabId), idle: false }; // asked at once: soon the tab will show the new page
  s.leaving.done = judgeNavigation(d, s, s.leaving).catch(() => {});
});
async function judgeNavigation(d, s, leaving) {
  const now = Date.now(), before = await leaving.from;
  const wanted = s.links.some((l) => l.url === bare(d.url) && now - l.time < CLICK_MS);
  if (before && !wanted && !sameSite(d.url, before)) {
    // The page opened a copy of itself in a new tab and is now turning the old tab into an ad.
    const copy = s.opens.some((o) => now - o.time < CLICK_MS && sameSite(o.url, before));
    if (copy && !SIGN_IN.test(d.url)) {
      if (!await guarded(before)) return;
      await chrome.tabs.update(d.tabId, { url: before });
      countClosed();
      return;
    }
    leaving.idle = askIfIdle(d.tabId, hostOf(d.url)).catch(() => false);
  }

  // A tab opened by a script jumps from site to site on its own.
  const { opened } = s;
  if (!opened || now - opened.time > CHAIN_MS) return;
  opened.sites.add(siteOf(hostOf(d.url)));
  const opener = await opened.from;
  if (SIGN_IN.test(d.url) || (opener && sameSite(d.url, opener))) opened.trusted = true;
  // The user clicked this very link: let it lead where it wants.
  if (stateOf(opened.source).links.some((l) => l.url === bare(opened.url))) opened.trusted = true;
  if (opened.trusted || s.links.length || opened.sites.size < CHAIN_SITES) return;
  if (opener && await guarded(opener)) await closeTab(d.tabId);
}
chrome.webNavigation.onCommitted.addListener((d) => {
  if (!isMainPage(d)) return;
  const s = stateOf(d.tabId), { leaving } = s;
  s.leaving = undefined;
  s.url = /^https?:/.test(d.url) ? d.url : '';
  // Typed addresses and bookmarks have other types.
  if (leaving && d.transitionType === 'link') returnFromAd(d.tabId, s, leaving).catch(() => {});
});
chrome.tabs.onRemoved.addListener((id) => tabState.delete(id));
