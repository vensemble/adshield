// Collects the classes, ids, link domains and attributes used on the page;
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
  const COMMON_ATTRS = new Set(['id', 'class', 'href', 'src', 'style', 'title', 'alt', 'width', 'height', 'type', 'name', 'target', 'rel']);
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
  send().then((active) => { if (!active) stop(); });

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

  const seen = new Set();
  const seenClassLists = new Set(); // identical class="..." values are parsed once
  let fresh = [];
  let roots = [];

  function note(token) {
    if (seen.has(token)) return;
    seen.add(token);
    fresh.push(token);
  }
  function collect(el) {
    const id = el.getAttribute('id');
    if (id) note('#' + id);
    const cls = el.getAttribute('class');
    if (cls && !seenClassLists.has(cls)) {
      seenClassLists.add(cls);
      for (const c of el.classList) note('.' + c);
    }
    const tag = el.localName;
    const href = tag === 'a' ? el.getAttribute('href') : null;
    if (tag === 'a') {
      if (href && href.includes('//') && el.hostname !== location.hostname) note('@' + el.hostname);
    } else if (tag.includes('-')) note('<' + tag);
    if (el.attributes.length > (id ? 1 : 0) + (cls ? 1 : 0) + (href ? 1 : 0)) {
      for (const name of el.getAttributeNames()) if (!COMMON_ATTRS.has(name)) note('[' + name);
    }
  }

  // The page is scanned while the browser is idle, in short slices, to avoid jank.
  const SLICE_MS = 8;
  let work = []; // element lists that are still to be scanned
  let pos = 0;
  let scheduled = false;

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestIdleCallback(run, { timeout: 250 });
  }
  function run() {
    scheduled = false;
    if (stopped) return;
    if (roots.length) {
      // Many small insertions are cheaper to handle in one pass.
      if (roots.length > 200) { work = [document.getElementsByTagName('*')]; pos = 0; }
      else for (const n of roots) {
        collect(n);
        if (n.firstElementChild) work.push(n.getElementsByTagName('*'));
      }
      roots = [];
    }
    const end = performance.now() + SLICE_MS;
    while (work.length) {
      const list = work[0];
      for (let el; (el = list[pos]); ) {
        collect(el);
        if (++pos % 128 === 0 && performance.now() > end) { flush(); schedule(); return; }
      }
      work.shift();
      pos = 0;
    }
    flush();
    if (seen.size > MAX_TOKENS) observer?.disconnect();
    if (seenClassLists.size > MAX_TOKENS) seenClassLists.clear();
  }
  function flush() {
    if (fresh.length) send(fresh);
    fresh = [];
  }
  function scanAll() {
    work = [document.getElementsByTagName('*')];
    pos = 0;
    schedule();
  }

  function watch() {
    scanAll();
    if (stopped) return;
    observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'attributes') noteChange(r.target, r.attributeName);
        else for (const n of r.addedNodes) if (n.nodeType === Node.ELEMENT_NODE) roots.push(n);
      }
      if (roots.length) schedule();
    });
    observer.observe(document, { childList: true, subtree: true, attributeFilter: ['class', 'id'] });
  }

  // A box may become an ad later, when the page changes its class or id. Values that are already known
  // are skipped at once, so menus and animations that switch the same classes cost next to nothing.
  let changed = new Set();
  let changeTimer;
  function noteChange(el, attribute) {
    const value = el.getAttribute(attribute);
    if (!value || (attribute === 'id' ? seen.has('#' + value) : seenClassLists.has(value))) return;
    changed.add(el);
    changeTimer ??= setTimeout(() => {
      changeTimer = undefined;
      work.push([...changed]);
      changed = new Set();
      schedule();
    }, 100);
  }

  if (document.readyState === 'loading') {
    // The page is slow to load: do the first pass without waiting for the end.
    const early = setTimeout(scanAll, 200);
    document.addEventListener('DOMContentLoaded', () => { clearTimeout(early); watch(); }, { once: true });
  } else watch();
})();