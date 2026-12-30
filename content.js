// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
// Collects the classes, ids, link domains and own tags used on the page;
// the service worker hides the elements that belong to ads.
(async () => {
  // Tiny invisible frames (counters, cookie sync) are left alone until they grow.
  const tiny = () => window !== window.top && (innerWidth < 10 || innerHeight < 10);
  while (tiny()) {
    await new Promise((done) => {
      addEventListener('resize', done, { once: true });
      if (document.readyState !== 'complete') addEventListener('load', done, { once: true });
    });
  }

  const MAX_TOKENS = 20000;
  let observer;
  let stopped = false;
  function stop() {
    stopped = true;
    observer?.disconnect();
  }
  async function send(tokens) {
    try {
      return await chrome.runtime.sendMessage({ type: 'hide', tokens });
    } catch {
      // After an update this copy of the script loses its extension; the new version adds its own copy.
      if (!chrome.runtime?.id) stop();
      return false;
    }
  }
  // Do not wait for the answer: scan right away and stop if blocking is off here.
  send().then((active) => { if (!active) stop(); else if (active === 'ads' && window === window.top) startClosing(); });

  // Clicks on links are reported, so that tabs opened by scripts can be told from those the user wanted.
  function onClick(e) {
    if (stopped || !e.isTrusted) return;
    const link = e.composedPath().find((n) => n.localName === 'a' && /^https?:/.test(n.href));
    if (link) setTimeout(() => chrome.runtime?.id && chrome.runtime.sendMessage({ type: 'link', url: link.href, followed: !e.defaultPrevented }).catch(() => {}));
  }
  addEventListener('click', onClick, true);
  addEventListener('auxclick', onClick, true);

  // An invisible link over the whole page catches the first click: take it away before that click.
  let pressed = -Infinity;
  addEventListener('pointerdown', (e) => {
    if (stopped || !e.isTrusted) return;
    if (e.timeStamp - pressed > 5000) {
      pressed = e.timeStamp;
      // Wakes the service worker, so that it is ready if this click opens an ad.
      if (chrome.runtime?.id) chrome.runtime.sendMessage({ type: 'press' }).catch(() => {});
    }
    const link = e.composedPath().find((n) => n.localName === 'a' && n.href);
    if (!link || link.hostname === location.hostname) return;
    const r = link.getBoundingClientRect();
    if (r.width < innerWidth * 0.8 || r.height < innerHeight * 0.8) return;
    const style = getComputedStyle(link);
    const visible = Number(style.opacity) > 0.05 && (link.innerText.trim() || link.querySelector('img,video,svg,canvas,iframe')
      || style.backgroundImage !== 'none' || !/^(transparent|rgba\(.*, 0(\.0\d*)?\))$/.test(style.backgroundColor));
    if (!visible) link.remove();
  }, true);

  // Fallback for "turn off your ad blocker" windows that no filter knows yet.
  function removeWall() {
    if (stopped) return;
    let box = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    for (; box && box !== document.body && box !== document.documentElement; box = box.parentElement) {
      if (getComputedStyle(box).position !== 'fixed') continue;
      const text = box.textContent;
      if (text.length > 3000 || !/ad.?block/i.test(text) || box.querySelector('input:not([type=hidden]), textarea')) return;
      box.style.setProperty('display', 'none', 'important');
      for (const el of [document.documentElement, document.body]) {
        if (getComputedStyle(el).overflowY === 'hidden') el.style.setProperty('overflow', 'auto', 'important');
      }
      removeWall(); // there may be a dark layer below the window
      return;
    }
  }
  if (window === window.top) for (const ms of [1500, 4000, 8000]) setTimeout(() => requestIdleCallback(removeWall), ms);

  // ---------- Empty places for ads ----------

  // Many sites keep the place of an ad free, often with the word "Advertisement". When the ad is blocked, a gap remains.
  // Such a box is closed if its name speaks of ads and nothing but that word is in it, twice in a row. If something
  // arrives later, the box is opened again.
  const AD_WORD = /(?:^|[-_:])(?:ads?|adv|adverts?|advertis(?:ing|ements?)|advertory|ad(?:slot|unit|form|box|spot|space|holder|wrapper|container|zone|block)s?|dfp|gpt|anzeigen?|werbung|reklam[ae]?|publicidad|publicidade|pubblicita|publicite|banners?(?!__))(?=$|[-_:\d])|(?:^ads?|(?<=[a-z\d])Ad(?:s|vert)?)(?=[A-Z])|(?<=[a-z\d])Ads?(?=$|[-_\d])/;
  const AD_LABEL = /^(?:[\s\d:.,|()\[\]–—-]|advertis(?:ement|ing)|ads?|sponsored|anzeigen?|werbung|реклама|publicidad|publicidade|publicité|pubblicità|reklam[aey]?|reklāma|reclam[ăe]|advertentie|annons|annonse|annonce|mainos|hirdetés|διαφήμιση|広告|광고)*$/i;
  const CONTENT = 'img, svg, picture, video, audio, canvas, object, embed, input, button, select, textarea, form, a[href], iframe[src]:not([src^="about:"])';
  const adNames = new Set(); // selectors of names that speak of ads
  const LATE = /\blazy/i; // gets its picture when it is scrolled into view
  const seenEmpty = new WeakSet();
  const closed = new Map(); // box -> [property, its former value, its former priority]
  let closing = false, lookTimer;

  function hasContent(box) {
    if (box.querySelector(CONTENT)) return true;
    const walk = document.createTreeWalker(box, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let text = '', n = 0;
    for (let node = box; node; node = walk.nextNode()) {
      if (++n > 60) return true;
      if (node.nodeType === Node.TEXT_NODE) {
        if (!/^(?:SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(node.parentNode.nodeName)) text += ` ${node.data}`;
        if (text.trim().length > 60) return true;
      } else if (node.shadowRoot || (node.localName.includes('-') && !AD_WORD.test(node.localName))) return true; // its inside is not visible from here
      else if (getComputedStyle(node).backgroundImage !== 'none') return true;
    }
    return !AD_LABEL.test(text.replace(/\s+/g, ' '));
  }
  function closeEmpty() {
    lookTimer = undefined;
    if (stopped) return;
    for (const [box, [property, value, priority]] of closed) {
      if (!box.isConnected) closed.delete(box);
      else if (hasContent(box)) { box.style.setProperty(property, value, priority); closed.delete(box); }
    }
    if (!adNames.size) return;
    let waiting = false, n = 0;
    for (const box of document.querySelectorAll([...adNames].join(','))) {
      if (++n > 300) break;
      if (closed.has(box) || box.offsetWidth < 100 || box.offsetHeight < 40 || box.contains(document.body) || LATE.test(box.getAttribute('class')) || hasContent(box)) continue;
      if (!seenEmpty.has(box)) { seenEmpty.add(box); waiting = true; continue; }
      // In a grid or a row the neighbours would move into the free place: there it only becomes invisible.
      const parent = getComputedStyle(box.parentElement);
      const beside = parent.display.includes('grid') || (parent.display.includes('flex') && !parent.flexDirection.startsWith('column'));
      const property = beside ? 'visibility' : 'display';
      closed.set(box, [property, box.style.getPropertyValue(property), box.style.getPropertyPriority(property)]);
      box.style.setProperty(property, beside ? 'hidden' : 'none', 'important');
    }
    if (waiting) lookLater(1500);
  }
  const lookLater = (ms) => { if (closing) lookTimer ??= setTimeout(() => requestIdleCallback(closeEmpty, { timeout: 500 }), ms); };
  function startClosing() {
    closing = true;
    if (document.readyState === 'complete') lookLater(1000);
    else addEventListener('load', () => lookLater(1000), { once: true });
    setTimeout(() => lookLater(0), 4000); // pages that load for ever
  }

  // Everything is reported once. Raw values are remembered, so a repeated one costs a single lookup.
  const ids = new Set(), classLists = new Set(), classes = new Set(), tags = new Set(), hosts = new Set([location.hostname]);
  let count = 0;
  let fresh = [];
  let roots = [];

  function isNew(set, value) {
    if (set.has(value)) return false;
    set.add(value);
    return true;
  }
  function note(token) {
    fresh.push(token);
    if (adNames.size < 200 && (token[0] === '.' || token[0] === '#') && AD_WORD.test(token.slice(1))) adNames.add(token[0] + CSS.escape(token.slice(1)));
    count++;
  }
  // 'https://user.example:80/path' -> 'user.example'. Cutting the text is many times faster than el.hostname, which parses the address.
  function hostIn(address) {
    const from = address.indexOf('//') + 2;
    if (from < 2) return '';
    let end = from;
    for (; end < address.length; end++) {
      const c = address.charCodeAt(end);
      if (c === 47 || c === 58 || c === 63 || c === 35) break; // / : ? #
    }
    return address.slice(from, end).toLowerCase();
  }
  // Runs for every element of every page: only what is looked up by the service worker is read.
  function collect(el) {
    const list = el.getAttribute('class');
    if (list && isNew(classLists, list)) {
      for (const c of list.split(/[ \t\n\f\r]+/)) if (c && isNew(classes, c)) note('.' + c);
    }
    const id = el.getAttribute('id');
    if (id && isNew(ids, id)) note('#' + id);
    const tag = el.localName;
    if (tag === 'a') {
      const address = el.getAttribute('href');
      const host = address && hostIn(address);
      if (host && isNew(hosts, host)) note('@' + host);
    } else if (isNew(tags, tag) && tag.includes('-')) note('<' + tag);
  }

  // Long pages are scanned in short slices, to avoid jank.
  const SLICE_MS = 8;
  let work = []; // roots or lists of elements that are still to be scanned
  let walker = null; // position in the first of them
  let scheduled = false;

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestIdleCallback(run, { timeout: 100 });
  }
  const walk = (root) => {
    if (root.nodeType === Node.ELEMENT_NODE) collect(root);
    return document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
  };
  // Continues where it stopped, also when the page has grown in the meantime. Returns false if time is up.
  function advance(end) {
    for (let n = 1; walker.nextNode(); n++) {
      collect(walker.currentNode);
      if (n % 128 === 0 && performance.now() > end) return false;
    }
    return true;
  }
  function run() {
    scheduled = false;
    if (stopped) return;
    if (roots.length) {
      // Many small insertions are cheaper to handle in one pass.
      if (roots.length > 200) { work = [document]; walker = null; } else work.push(...roots);
      roots = [];
    }
    const end = performance.now() + SLICE_MS;
    while (work.length) {
      walker ??= walk(work[0]);
      if (!advance(end)) { flush(); schedule(); return; }
      work.shift();
      walker = null;
    }
    flush();
    if (adNames.size || closed.size) lookLater(2000);
    if (count > MAX_TOKENS) observer?.disconnect();
    if (classLists.size > MAX_TOKENS) classLists.clear();
  }
  function scanAll() {
    work = [document];
    schedule();
  }
  function flush() {
    if (fresh.length) send(fresh);
    fresh = [];
  }

  function watch() {
    if (stopped) return;
    observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'attributes') noteChange(r.target, r.attributeName);
        else {
          for (const n of r.addedNodes) if (n.nodeType === Node.ELEMENT_NODE) roots.push(n);
          // The place where the scan has stopped was moved or removed: start this part again.
          if (walker) for (const n of r.removedNodes) if (n.contains(walker.currentNode)) walker.currentNode = walker.root;
        }
      }
      if (roots.length) schedule();
    });
    observer.observe(document, { childList: true, subtree: true, attributeFilter: ['class', 'id'] });
    walker = null;
    scanAll(); // the whole page once more: scripts may have added something above the place reached so far
  }

  // A box may become an ad later, when the page changes its class or id. Values that are already known
  // are skipped at once, so menus and animations that switch the same classes cost next to nothing.
  let changed = new Set();
  let changeTimer;
  function noteChange(el, attribute) {
    const value = el.getAttribute(attribute);
    if (!value || (attribute === 'id' ? ids : classLists).has(value)) return;
    changed.add(el);
    changeTimer ??= setTimeout(() => {
      changeTimer = undefined;
      for (const box of changed) collect(box);
      changed = new Set();
      flush();
    }, 100);
  }

  if (document.readyState === 'loading') {
    // The page is still arriving: look through each new part, then once more through the whole page.
    // The first looks do not wait for an idle moment: a busy page has none, and its first ads would be drawn.
    let timer, looks = 0;
    const later = (ms) => { timer = setTimeout(() => (looks > 4 ? requestIdleCallback(next, { timeout: 100 }) : next()), ms); };
    function next() {
      if (stopped || observer) return;
      looks++;
      walker ??= walk(document);
      advance(performance.now() + SLICE_MS / 2);
      flush();
      later(looks > 2 ? 60 : 15);
    }
    later(5);
    document.addEventListener('DOMContentLoaded', () => { clearTimeout(timer); watch(); }, { once: true });
  } else watch();
})();
