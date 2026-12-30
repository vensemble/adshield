// Runs only on sites that need a fix and stops the scripts that insert ads or detect ad blockers.
// The rules come from the numbered file and common.js, inserted just before; no script of the page runs in between.
(() => {
  'use strict';
  const [OWN, HOSTS, EXCEPT, COMMON = []] = globalThis.adshieldFix; // fixes for cookie banners and annoyances have no common.js
  const RULES = [...OWN, ...COMMON];
  delete globalThis.adshieldFix;

  // ---------- Helpers ----------

  const noop = () => {};
  const isObject = (v) => (typeof v === 'object' && v !== null) || typeof v === 'function';
  const TOKEN = Math.random().toString(36).slice(2);
  // Scripts are stopped by an error with a random name, which is then kept out of the console.
  const stop = () => { throw new ReferenceError(TOKEN); };
  addEventListener('error', (e) => {
    if (String(e.message).includes(TOKEN)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  // 'text' or '/regular expression/flags'. Nothing or '*' matches everything.
  // The flag "g" counts only where every occurrence is replaced: a test with it would remember its place.
  function pattern(p = '', all = false) {
    if (p === '' || p === '*') return /^/;
    const m = /^\/(.+)\/([gimsu]*)$/s.exec(p);
    return m ? new RegExp(m[1], all ? m[2] : m[2].replace('g', '')) : new RegExp(p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  }
  // The same, but '!text' means "does not match".
  function matcher(p = '') {
    const not = p[0] === '!';
    const re = pattern(not ? p.slice(1) : p);
    return (s) => re.test(s) !== not;
  }
  const source = (v) => { try { return typeof v === 'object' && v ? String(v.handleEvent ?? v) : String(v); } catch { return ''; } };
  const options = (list) => { const o = {}; for (let i = 0; i < list.length; i += 2) o[list[i]] = list[i + 1]; return o; };

  // A Proxy keeps toString() native, so the page cannot tell that the function was changed.
  function wrap(owner, name, apply) {
    const fn = owner?.[name];
    if (typeof fn === 'function') owner[name] = new Proxy(fn, { apply });
  }
  // '/regular expression/replacement/flags' -> a function that changes a text
  function replacer(raw) {
    const m = /^\/((?:[^/\\]|\\.)+)\/((?:[^/\\]|\\.)*)\/([gimsu]*)$/s.exec(raw);
    if (!m) return null;
    const re = new RegExp(m[1], m[3]), to = m[2].replaceAll('\\/', '/');
    return (text) => text.replace(re, to);
  }
  // Commas inside of brackets and quotation marks do not separate: 'a:is(b, c), d' -> ['a:is(b, c)', 'd']
  function splitList(text) {
    const out = [''];
    let depth = 0, quote = '';
    for (const c of text) {
      if (quote) { if (c === quote) quote = ''; } else if (c === '"' || c === "'") quote = c;
      else if (c === '(' || c === '[') depth++;
      else if (c === ')' || c === ']') depth--;
      if (c === ',' && !depth && !quote) out.push(''); else out[out.length - 1] += c;
    }
    return out.map((x) => x.trim()).filter(Boolean);
  }
  // 'host >>> inner' also looks into open shadow roots.
  function deep(selector) {
    if (selector.startsWith('xpath(')) return document.evaluate(selector.slice(6, -1), document, null, XPathResult.FIRST_ORDERED_NODE_TYPE).singleNodeValue;
    let from = document;
    for (const part of selector.split(' >>> ')) {
      const el = (from.shadowRoot ?? from).querySelector(part.trim());
      if (!el) return null;
      from = el;
    }
    return from;
  }
  // Several rules for one function share a single wrapper: every further layer would slow down each call.
  const shared = new Map();
  function share(kind, path, rule, make) {
    const key = `${kind} ${path}`, rules = shared.get(key);
    if (rules) { rules.unshift(rule); return; } // the newest comes first, as if it were the outer layer
    const own = [rule], [owner, name] = resolve(path);
    shared.set(key, own);
    wrap(owner, name, make(own));
  }
  function resolve(path) {
    const parts = path.split('.');
    const name = parts.pop();
    let owner = window;
    for (const p of parts) { owner = owner?.[p]; if (!isObject(owner)) return []; }
    return [owner, name];
  }
  // Calls hook on every read of window.a.b.c, also when the objects are created later.
  function onAccess(owner, path, make) {
    const i = path.indexOf('.');
    const name = i < 0 ? path : path.slice(0, i);
    const old = Object.getOwnPropertyDescriptor(owner, name);
    if (old && !old.configurable) return;
    if (i < 0) { Object.defineProperty(owner, name, make(owner[name], old)); return; }
    const rest = path.slice(i + 1);
    let value = owner[name];
    if (isObject(value)) onAccess(value, rest, make);
    if (old && isObject(value)) return;
    Object.defineProperty(owner, name, {
      configurable: true, enumerable: true, get: () => value,
      set(v) { value = v; if (isObject(v)) onAccess(v, rest, make); },
    });
  }
  function whenReady(run, stay = true) {
    const go = () => {
      run();
      if (!stay) return;
      let timer;
      new MutationObserver(() => { timer ??= setTimeout(() => { timer = undefined; run(); }, 50); })
        .observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'href'] });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go, { once: true });
    else go();
  }
  const each = (selector, run) => { try { document.querySelectorAll(selector).forEach(run); } catch { /* unknown selector */ } };

  const CONSTANTS = {
    undefined, false: false, true: true, null: null, '': '', "''": '', yes: 'yes', no: 'no', on: 'on', off: 'off', NaN,
    noopFunc: () => {}, trueFunc: () => true, falseFunc: () => false, throwFunc: () => { throw ''; }, noopCallbackFunc: () => () => {},
    noopPromiseResolve: () => Promise.resolve(new Response()), noopPromiseReject: () => Promise.reject(new Error()),
    emptyObj: {}, '{}': {}, emptyArr: [], '[]': [],
  };
  function constant(raw, as) {
    let v;
    if (Object.hasOwn(CONSTANTS, raw)) v = CONSTANTS[raw];
    else if (/^-?\d+(\.\d+)?$/.test(raw)) v = Number(raw);
    else if (raw?.startsWith('{')) { try { v = JSON.parse(raw).value; } catch { return [false]; } }
    else return [false];
    if (as === 'function') return [true, () => v];
    if (as === 'callback') return [true, () => () => v];
    if (as === 'resolved') return [true, Promise.resolve(v)];
    if (as === 'rejected') return [true, Promise.reject(v)];
    return [true, v];
  }

  // Removes 'a.b.[].c' from an object. '[]' or '{}' or '*' stands for every element, '[-]' and '{-}' remove whole elements.
  function prune(o, path, remove = true) {
    if (!isObject(o)) return false;
    const i = path.indexOf('.');
    const name = i < 0 ? path : path.slice(0, i), rest = i < 0 ? '' : path.slice(i + 1);
    if (name === '[-]' || name === '{-}') {
      let hit = false;
      for (const k of Object.keys(o).reverse()) {
        if (!prune(o[k], rest, false)) continue;
        hit = true;
        if (remove) { if (Array.isArray(o)) o.splice(k, 1); else delete o[k]; }
      }
      return hit;
    }
    if (name === '[]' || name === '{}' || name === '*') {
      if (name === '[]' && !Array.isArray(o)) return false;
      let hit = false;
      for (const k of Object.keys(o)) {
        if (rest) hit = prune(o[k], rest, remove) || hit;
        else { hit = true; if (remove) delete o[k]; }
      }
      return hit;
    }
    if (!Object.hasOwn(o, name)) return false;
    if (rest) return prune(o[name], rest, remove);
    if (remove) delete o[name];
    return true;
  }
  function pruner(paths = '', needed = '') {
    const all = paths.split(/\s+/).filter(Boolean), must = needed.split(/\s+/).filter(Boolean);
    return (o) => {
      if (isObject(o) && must.every((p) => prune(o, p, false))) for (const p of all) prune(o, p);
      return o;
    };
  }

  // The part of the JSONPath syntax of uBlock Origin that YouTube needs. '[?.a.b*="text"]' is a condition (also == and =/regular expression/),
  // '.a' goes one level down, and the end says what to do: '+={...}' adds values, '=repl({"regex":...,"replacement":...})' changes a text.
  function editor(query) {
    const steps = [];
    let rest = query, m;
    while (!(m = /^(?:\+=(\{.*\})|=repl\((\{.*\})\))$/s.exec(rest))) {
      if ((m = /^\[\?((?:\.\w+)+)(?:(\*=|==|=)("[^"]*"|\/(?:[^/\\]|\\.)+\/))?\]/.exec(rest))) {
        const [, path, how, raw] = m;
        const value = how && (raw[0] === '"' ? JSON.parse(raw) : pattern(raw));
        const ok = !how ? (v) => v !== undefined : how === '==' ? (v) => v === value
          : how === '*=' ? (v) => typeof v === 'string' && v.includes(value) : (v) => typeof v === 'string' && value.test(v);
        const names = path.slice(1).split('.');
        steps.push({ test: (o) => ok(names.reduce((x, k) => x?.[k], o)) });
      } else if ((m = /^\.(\w+)/.exec(rest))) steps.push({ name: m[1] });
      else throw new Error('unknown syntax');
      rest = rest.slice(m[0].length);
    }
    const add = m[1] && JSON.parse(m[1]), change = m[2] && JSON.parse(m[2]);
    const re = change && new RegExp(/^\/(.+)\/$/s.exec(change.regex)?.[1] ?? change.regex);
    return (o) => {
      let owner, name, now = o;
      for (const step of steps) {
        if (!isObject(now)) return;
        if (step.test) { if (!step.test(now)) return; } else { owner = now; name = step.name; now = now[name]; }
      }
      if (add && isObject(now)) Object.assign(now, structuredClone(add));
      else if (change && owner && typeof now === 'string') owner[name] = now.replace(re, change.replacement);
    };
  }

  // 'text method:POST': every part must match the request.
  function requestMatcher(text = '') {
    const parts = text.split(/\s+/).filter(Boolean).map((p) => {
      const m = /^(url|method|body|mode|credentials|cache|referrer|redirect|keepalive|integrity|headers):(.+)$/.exec(p);
      return [m ? m[1] : 'url', matcher(m ? m[2] : p)];
    });
    return (request) => parts.length > 0 && parts.every(([k, ok]) => ok(String(request[k] ?? '')));
  }
  // Read past properties that a page puts on a request to pretend that it goes somewhere else.
  const real = (request, name) => Object.getOwnPropertyDescriptor(Request.prototype, name).get.call(request);
  function fetchInfo([input, init]) {
    const r = input instanceof Request ? Object.fromEntries(['url', 'method', 'mode', 'credentials'].map((n) => [n, real(input, n)])) : { url: String(input) };
    return { url: r.url, method: init?.method ?? r.method ?? 'GET', body: init?.body, mode: init?.mode ?? r.mode, credentials: init?.credentials ?? r.credentials };
  }
  const BODIES = { emptyObj: '{}', emptyArr: '[]', emptyStr: '', '{}': '{}', '[]': '[]' };
  const bodyOf = (directive = '', trusted = false) => {
    const length = /^length:(\d+)/.exec(directive);
    return directive === 'true' ? TOKEN.repeat(4) : length ? TOKEN.repeat(Math.ceil(Math.min(length[1], 500000) / TOKEN.length)).slice(0, length[1])
      : BODIES[directive] ?? (trusted && !directive.startsWith('war:') ? directive : '');
  };
  // Changes the text of an answer from the server.
  function answerText(change, what) {
    const ok = what ? requestMatcher(what) : () => true;
    return {
      fetch: () => wrap(window, 'fetch', (fn, self, args) => {
        const answer = Reflect.apply(fn, self, args);
        if (!ok(fetchInfo(args))) return answer;
        return answer.then((r) => r.clone().text().then((old) => {
          const text = change(old);
          if (text === old) return r;
          const changed = new Response(text, { status: r.status, statusText: r.statusText, headers: r.headers });
          return Object.defineProperties(changed, { url: { value: r.url }, type: { value: r.type } });
        }).catch(() => r));
      }),
      xhr() {
        const watched = new WeakSet();
        wrap(XMLHttpRequest.prototype, 'open', (fn, self, args) => {
          if (ok({ method: args[0], url: String(args[1]) })) watched.add(self); else watched.delete(self);
          return Reflect.apply(fn, self, args);
        });
        for (const name of ['response', 'responseText']) {
          const old = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, name);
          Object.defineProperty(XMLHttpRequest.prototype, name, { ...old, get() {
            const v = old.get.call(this);
            return this.readyState === 4 && typeof v === 'string' && watched.has(this) ? change(v) : v;
          } });
        }
      },
    };
  }
  const textChange = (needle, to) => { const re = needle === '*' || needle === '' ? /^[\s\S]*$/ : pattern(needle, true); return (text) => text.replace(re, to); };

  function timers(name, needle, delay) {
    if (!needle && !delay) return;
    const okText = matcher(needle), notDelay = delay?.[0] === '!', ms = parseInt(notDelay ? delay.slice(1) : delay, 10);
    wrap(window, name, (fn, self, args) => {
      if (okText(source(args[0])) && (Number.isNaN(ms) || (Math.trunc(args[1] ?? 0) === ms) !== notDelay)) args[0] = noop;
      return Reflect.apply(fn, self, args);
    });
  }
  function faster(name, needle, delay = '1000', boost = '0.05') {
    const ok = matcher(needle), ms = parseInt(delay, 10), k = Math.min(50, Math.max(0.001, parseFloat(boost) || 0.05));
    wrap(window, name, (fn, self, args) => {
      if ((delay === '*' || args[1] === (ms || 1000)) && ok(source(args[0]))) args[1] *= k;
      return Reflect.apply(fn, self, args);
    });
  }
  // Pages with Trusted Types accept a new script text only from a policy. It stays private to this file.
  let policy;
  function scriptText(text) {
    policy ??= window.trustedTypes?.createPolicy('p' + Math.random().toString(36).slice(2), { createScript: (s) => s }) ?? { createScript: (s) => s };
    return policy.createScript(text);
  }
  function nodeText(change, nodeName, needle, extra) {
    const name = pattern(/^\/.*\/$/.test(nodeName) ? nodeName : `/^${nodeName}$/i`), re = pattern(needle, true);
    const o = options(extra), must = pattern(o.condition ?? o.includes), never = o.excludes ? pattern(o.excludes) : null;
    let left = Number(o.sedCount) || Infinity;
    const check = (node) => {
      if (left <= 0 || node === document.currentScript || !name.test(node.nodeName)) return;
      const text = node.textContent;
      re.lastIndex = 0;
      if (!re.test(text) || !must.test(text) || never?.test(text)) return;
      left--;
      re.lastIndex = 0;
      try {
        const next = change(text, re);
        node.textContent = node instanceof HTMLScriptElement ? scriptText(next) : next;
      } catch { /* protected by the page */ }
    };
    // Only elements with this name are looked up inside of new parts. Text nodes are never found there.
    const inside = nodeName[0] === '/' ? '*' : /^[a-z][\w-]*$/i.test(nodeName) ? nodeName : '';
    const checkInside = (node) => { if (inside) node.querySelectorAll(inside).forEach(check); };
    // Scripts are changed after they are added and before they run.
    const observer = new MutationObserver((records) => {
      for (const r of records) for (const n of r.addedNodes) {
        check(n);
        if (n.firstElementChild) checkInside(n);
      }
      if (left <= 0) observer.disconnect();
    });
    observer.observe(document, { childList: true, subtree: true });
    checkInside(document);
  }
  const STORED = /^(?:|undefined|null|true|false|yes|no|on|off|accept(?:ed)?|reject(?:ed)?|den(?:y|ied)|allow(?:ed)?|necessary|required|essential|ok|closed?|hide|hidden|done|dismiss(?:ed)?|\{\}|\[\]|emptyObj|emptyArr|\$remove\$|-?\d{1,5})$/i;
  const stamp = (v) => String(v).replace('$now$', Date.now()).replace('$currentDate$', Date()).replace('$currentISODate$', new Date().toISOString());
  function store(area, key, value, trusted) {
    if (!trusted && !STORED.test(value)) return;
    if (value === '$remove$') {
      const re = pattern(key);
      for (const k of Object.keys(area)) if (/^\//.test(key) ? re.test(k) : k === key) area.removeItem(k);
    } else area.setItem(key, { emptyObj: '{}', emptyArr: '[]' }[value] ?? stamp(value));
  }
  function cookie(name, value, path = '/', trusted, age = '') {
    if (!trusted && !STORED.test(value)) return;
    if (document.cookie.split('; ').includes(`${name}=${value}`)) return;
    const seconds = { '1day': 86400, '1year': 31536000 }[age] ?? Number(age);
    document.cookie = `${name}=${stamp(value)}; path=${path === 'none' ? '' : path || '/'}${seconds ? `; max-age=${seconds}` : ''}`;
  }

  // ---------- Actions used by the filter lists ----------

  const S = {
    'set-constant'(path, raw, ...rest) {
      const [known, value] = constant(raw, rest[rest.indexOf('as') + 1 || -1]);
      if (!known) return;
      if (value instanceof Promise) value.catch(noop);
      onAccess(window, path, (current, old) => {
        // A value of another type means that the page uses this name for something else.
        if (current != null && value != null && typeof current !== typeof value) return old ?? { value: current, writable: true, configurable: true };
        return { configurable: true, enumerable: true, get: () => value, set: noop };
      });
    },
    'abort-on-property-read'(path) { onAccess(window, path, () => ({ get: stop, set: noop })); },
    'abort-on-property-write'(path) {
      const [owner, name] = resolve(path);
      if (!owner) return;
      delete owner[name];
      Object.defineProperty(owner, name, { get: () => undefined, set: stop });
    },
    'abort-current-script'(path, needle, context) {
      const [owner, name] = resolve(path);
      if (!owner) return;
      const re = pattern(needle), from = context ? pattern(context) : null, me = document.currentScript;
      const old = Object.getOwnPropertyDescriptor(owner, name);
      if (old && !old.configurable) return;
      let value = owner[name];
      const check = () => {
        const s = document.currentScript;
        if (!(s instanceof HTMLScriptElement) || s === me || (from && !from.test(s.src))) return;
        if (re.test(s.textContent)) stop();
      };
      Object.defineProperty(owner, name, {
        configurable: true, enumerable: old?.enumerable ?? true,
        get() { check(); return old?.get ? old.get.call(this) : value; },
        set(v) { check(); if (old?.set) old.set.call(this, v); else value = v; },
      });
    },
    'abort-on-stack-trace'(path, needle) {
      const re = pattern(needle);
      const check = () => {
        const lines = (new Error().stack ?? '').split('\n').slice(3)
          .map((l) => l.replace(/\(?(https?:[^\s)]*)\)?/, (_, u) => (u.replace(/:\d+:\d+$/, '') === location.href.replace(/#.*/, '') ? 'inlineScript ' + u : u)).trim());
        if (re.test('stackDepth:' + lines.length + '\t' + lines.join('\t'))) stop();
      };
      onAccess(window, path, (value, old) => ({
        configurable: true, get() { check(); return old?.get ? old.get.call(this) : value; }, set(v) { check(); value = v; },
      }));
    },
    'prevent-setTimeout': (needle, delay) => timers('setTimeout', needle, delay),
    'prevent-setInterval': (needle, delay) => timers('setInterval', needle, delay),
    'prevent-requestAnimationFrame'(needle) {
      if (!needle) return;
      const ok = matcher(needle);
      wrap(window, 'requestAnimationFrame', (fn, self, args) => Reflect.apply(fn, self, ok(source(args[0])) ? [noop] : args));
    },
    'nano-setInterval-booster': (...a) => faster('setInterval', ...a),
    'nano-setTimeout-booster': (...a) => faster('setTimeout', ...a),
    'prevent-addEventListener'(type, needle, ...extra) {
      if (!type && !needle) return;
      const okType = matcher(type), okText = matcher(needle), { elements } = options(extra);
      wrap(EventTarget.prototype, 'addEventListener', (fn, self, args) => {
        const target = !elements || (elements === 'window' ? self === window : elements === 'document' ? self === document : self?.matches?.(elements));
        if (args[1] && target && okType(String(args[0])) && okText(source(args[1]))) return undefined;
        return Reflect.apply(fn, self, args);
      });
    },
    'prevent-fetch'(what, body, ...trusted) {
      const ok = requestMatcher(what);
      wrap(window, 'fetch', (fn, self, args) => {
        const info = fetchInfo(args);
        if (!ok(info)) return Reflect.apply(fn, self, args);
        const r = new Response(bodyOf(body, trusted[0] === true), { statusText: 'OK' });
        Object.defineProperty(r, 'url', { value: info.url });
        return Promise.resolve(r);
      });
    },
    'trusted-prevent-fetch': (what, body) => S['prevent-fetch'](what, body, true),
    'trusted-prevent-xhr': (what, body) => S['prevent-xhr'](what, body, true),
    'prevent-xhr'(what, body, ...trusted) {
      const ok = requestMatcher(what), caught = new WeakMap();
      wrap(XMLHttpRequest.prototype, 'open', (fn, self, args) => {
        const info = { method: args[0], url: String(args[1]) };
        if (ok(info)) caught.set(self, info); else caught.delete(self);
        return Reflect.apply(fn, self, args);
      });
      wrap(XMLHttpRequest.prototype, 'send', (fn, self, args) => {
        if (!caught.has(self)) return Reflect.apply(fn, self, args);
        const text = bodyOf(body, trusted[0] === true);
        let response = text;
        if (self.responseType === 'json') { try { response = JSON.parse(text); } catch { response = {}; } }
        if (self.responseType === 'arraybuffer') response = new ArrayBuffer(0);
        if (self.responseType === 'blob') response = new Blob([]);
        const values = { readyState: 4, status: 200, statusText: 'OK', response, responseURL: caught.get(self).url };
        if (/^(text)?$/.test(self.responseType)) values.responseText = text;
        for (const [k, v] of Object.entries(values)) Object.defineProperty(self, k, { value: v, configurable: true });
        setTimeout(() => { for (const e of ['readystatechange', 'load', 'loadend']) self.dispatchEvent(new Event(e)); }, 1);
        return undefined;
      });
    },
    'prevent-window-open'(needle = '', delay = '', decoy = '') {
      // The older form is ('0' or '1', pattern, delay).
      if (needle === '0' || needle === '1') [needle, delay] = [(needle === '0' ? '!' : '') + delay, decoy];
      const ok = needle ? matcher(needle) : () => true;
      const page = { closed: false, close: noop, focus: noop, blur: noop, postMessage: noop, moveTo: noop, resizeTo: noop, opener: null, location: { href: 'about:blank', replace: noop }, document: { write: noop, close: noop, open: noop } };
      wrap(window, 'open', (fn, self, args) => (ok(args.join(' ')) ? (delay || decoy ? page : null) : Reflect.apply(fn, self, args)));
    },
    'remove-node-text': (name, needle, ...extra) => nodeText(() => '', name, needle, extra),
    'replace-node-text': (name, needle, to = '', ...extra) => nodeText((text, re) => text.replace(needle === '' || needle === '*' ? text : re, to), name, needle, extra),
    'json-prune'(paths, needed, stack) {
      const run = pruner(paths, needed), from = stack && stack !== 'stackToMatch' ? pattern(stack) : null;
      const go = (o) => (!from || from.test(new Error().stack) ? run(o) : o);
      wrap(JSON, 'parse', (fn, self, args) => go(Reflect.apply(fn, self, args)));
      wrap(Response.prototype, 'json', (fn, self, args) => Reflect.apply(fn, self, args).then(go));
    },
    'json-prune-fetch-response'(paths, needed, ...extra) {
      const run = pruner(paths, needed), what = options(extra).propsToMatch, ok = what ? requestMatcher(what) : () => true;
      wrap(window, 'fetch', (fn, self, args) => {
        const answer = Reflect.apply(fn, self, args);
        if (!ok(fetchInfo(args))) return answer;
        return answer.then((r) => r.clone().json().then((o) => {
          const changed = new Response(JSON.stringify(run(o)), { status: r.status, statusText: r.statusText, headers: r.headers });
          Object.defineProperties(changed, { url: { value: r.url }, type: { value: r.type } });
          return changed;
        }).catch(() => r));
      });
    },
    'json-prune-xhr-response'(paths, needed, ...extra) {
      const run = pruner(paths, needed), what = options(extra).propsToMatch, ok = what ? requestMatcher(what) : () => true, watched = new WeakSet();
      wrap(XMLHttpRequest.prototype, 'open', (fn, self, args) => {
        if (ok({ method: args[0], url: String(args[1]) })) watched.add(self); else watched.delete(self);
        return Reflect.apply(fn, self, args);
      });
      for (const name of ['response', 'responseText']) {
        const old = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, name);
        Object.defineProperty(XMLHttpRequest.prototype, name, {
          ...old,
          get() {
            const v = old.get.call(this);
            if (this.readyState !== 4 || !watched.has(this)) return v;
            if (typeof v !== 'string') return run(v);
            try { return JSON.stringify(run(JSON.parse(v))); } catch { return v; }
          },
        });
      }
    },
    'trusted-edit-inbound-object'(path, index, query) {
      share('edit', path, [index, editor(query)], (rules) => (fn, self, args) => {
        for (const [i, change] of rules) if (isObject(args[i])) { try { change(args[i]); } catch { /* a frozen object stays as it is */ } }
        return Reflect.apply(fn, self, args);
      });
    },
    'trusted-replace-argument'(path, index, raw, ...extra) {
      const [owner, name] = resolve(path), fn = owner?.[name], at = parseInt(index, 10);
      if (typeof fn !== 'function' || Number.isNaN(at)) return;
      const change = raw?.startsWith('repl:/') ? replacer(raw.slice(5)) : null;
      const [known, value] = change ? [true] : constant(raw);
      if (!known) return;
      const { condition } = options(extra), re = condition ? pattern(condition) : null;
      const swap = (args) => {
        const i = at < 0 ? args.length + at : at;
        if (i >= 0 && i < args.length && (!re || re.test(source(args[i])))) args[i] = change ? change(String(args[i])) : value;
        return args;
      };
      owner[name] = new Proxy(fn, {
        apply: (target, self, args) => Reflect.apply(target, self, swap(args)),
        construct: (target, args, own) => Reflect.construct(target, swap(args), own),
      });
    },
    'trusted-replace-fetch-response': (needle, to = '', what = '') => answerText(textChange(needle, to), what).fetch(),
    'trusted-replace-xhr-response': (needle, to = '', what = '') => answerText(textChange(needle, to), what).xhr(),
    'prevent-innerHTML'(selector, needle) {
      const old = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML'), ok = matcher(needle);
      Object.defineProperty(Element.prototype, 'innerHTML', { ...old, set(v) {
        if ((!selector || this.matches(selector)) && ok(String(v))) return;
        old.set.call(this, v);
      } });
    },
    'alert-buster'() { window.alert = new Proxy(window.alert, { apply: noop }); },
    'refresh-defuser'(seconds = '') {
      whenReady(() => {
        const content = document.querySelector('meta[http-equiv="refresh" i][content]')?.content;
        if (content) setTimeout(() => window.stop(), Math.max(parseFloat(seconds || content) || 0, 0) * 1000);
      }, false);
    },
    'disable-newtab-links'() {
      document.addEventListener('click', (e) => { if (e.target.closest?.('a[target="_blank"]')) { e.preventDefault(); e.stopPropagation(); } }, true);
    },
    // The button "reject all" of a cookie banner: tools/build_lists.py leaves out those that agree. Works only for the first seconds of a page.
    'trusted-click-element'(selectors = '', when = '', delay = '') {
      const stored = (condition) => {
        const [, not, kind, name, value = ''] = /^\s*(!?)(cookie|localStorage):\s*([^=]+)(?:=(.*))?$/s.exec(condition) ?? [];
        if (!kind) return true;
        const list = kind === 'cookie' ? document.cookie.split(/;\s*/) : Object.entries(localStorage).map((x) => x.join('='));
        const re = /^\/.+\/i?$/.test(name) ? pattern(name) : null;
        return list.some((x) => (re ? re.test(x) : x.startsWith(`${name.trim()}=${value}`))) !== Boolean(not);
      };
      try { if (when && !when.split(',').every(stored)) return; } catch { return; } // storage may be forbidden
      const steps = splitList(selectors), wait = parseInt(delay, 10) || 1;
      let end = performance.now() + wait + 10000;
      const next = () => {
        if (/^\d+$/.test(steps[0] ?? '')) { const ms = Number(steps.shift()); end += ms; setTimeout(next, ms); return; }
        if (!steps.length || performance.now() > end) return;
        let el;
        const [, visible, selector] = /^(;when-visible:)?(.*)$/s.exec(steps[0]);
        try { el = deep(selector); } catch { return; }
        if (el && (!visible || el.offsetWidth)) { steps.shift(); el.click(); }
        setTimeout(next, 100);
      };
      setTimeout(next, wait);
    },
    'noeval-if'(needle) { const ok = matcher(needle); wrap(window, 'eval', (fn, self, args) => (needle && ok(String(args[0])) ? undefined : Reflect.apply(fn, self, args))); },
    noeval() { wrap(window, 'eval', noop); },
    'set-local-storage-item': (k, v) => store(localStorage, k, v),
    'set-session-storage-item': (k, v) => store(sessionStorage, k, v),
    'trusted-set-local-storage-item': (k, v) => store(localStorage, k, v, true),
    'trusted-set-session-storage-item': (k, v) => store(sessionStorage, k, v, true),
    'set-cookie': (name, value, path) => cookie(name, value, path),
    'trusted-set-cookie': (name, value, age, path) => cookie(name, value, path, true, age),
    'set-cookie-reload'(name, value, path, trusted = false) {
      const has = () => document.cookie.split('; ').includes(`${name}=${value}`);
      if (has()) return;
      cookie(name, value, path, trusted);
      if (has()) location.reload(); // not if cookies are forbidden: that would never end
    },
    'trusted-set-cookie-reload': (name, value, age, path) => S['set-cookie-reload'](name, value, path, true),
    'remove-cookie'(needle) {
      const re = pattern(needle);
      const run = () => {
        for (const pair of document.cookie.split(';')) {
          const name = pair.split('=')[0].trim();
          if (!name || !re.test(name)) continue;
          const parts = location.hostname.split('.');
          for (const domain of ['', ...parts.slice(0, -1).map((_, i) => '; domain=.' + parts.slice(i).join('.'))]) {
            document.cookie = `${name}=; max-age=0; path=/${domain}`;
          }
        }
      };
      run();
      addEventListener('beforeunload', run);
    },
    'remove-attr'(names, selector, when = '') {
      const list = names.split(/\s*\|\s*/);
      whenReady(() => each(selector || list.map((n) => `[${n}]`).join(), (el) => list.forEach((n) => el.removeAttribute(n))), !/complete/.test(when));
    },
    'remove-class'(names, selector, when = '') {
      const list = names.split(/\s*\|\s*/);
      whenReady(() => each(selector || list.map((n) => '.' + CSS.escape(n)).join(), (el) => el.classList.remove(...list)), !/complete/.test(when));
    },
    'trusted-set-attr'(selector, name, value = '') { if (!/^on|^srcdoc$/i.test(name)) whenReady(() => each(selector, (el) => { if (el.getAttribute(name) !== value) el.setAttribute(name, value); })); },
    'set-attr'(selector, name, value = '') {
      if (/^on|^srcdoc$/i.test(name) || !/^(?:|true|false|\d{1,5}|\[[\w-]+\])$/.test(value)) return;
      whenReady(() => each(selector, (el) => { const v = value[0] === '[' ? el.getAttribute(value.slice(1, -1)) : value; if (v !== null && el.getAttribute(name) !== v) el.setAttribute(name, v); }));
    },
    'href-sanitizer'(selector, from = 'text') {
      const read = from[0] === '?' && !from.includes(' ') ? (a) => new URL(a.href).searchParams.get(from.slice(1))
        : /^\[[\w-]+\]$/.test(from) ? (a) => a.getAttribute(from.slice(1, -1)) : from === 'text' ? (a) => a.textContent.trim() : null;
      if (!read) return;
      whenReady(() => each(selector, (a) => { try { const u = new URL(read(a)); if (u.protocol === 'https:' && a.href !== u.href) a.href = u.href; } catch { /* no address there */ } }));
    },
    nowebrtc() {
      for (const name of ['RTCPeerConnection', 'webkitRTCPeerConnection']) {
        if (!window[name]) continue;
        const Fake = function () {};
        Object.assign(Fake.prototype, { close: noop, createDataChannel: noop, createOffer: () => new Promise(noop), setRemoteDescription: noop, addEventListener: noop, toString: () => '[object RTCPeerConnection]' });
        window[name] = Fake;
      }
    },
    'popads-dummy'() { for (const name of ['PopAds', 'popns']) { delete window[name]; Object.defineProperty(window, name, { value: {} }); } },
    'popads.net'() { for (const name of ['PopAds', 'popns']) S['abort-on-property-write'](name); },
    nofab() {
      const Fab = function () { const run = (f) => { if (typeof f === 'function') setTimeout(f, 1); return this; }; Object.assign(this, { check: () => true, clearEvent: noop, emitEvent: noop, setOption: noop, options: {}, onDetected: () => this, onNotDetected: run, on: (hit, f) => (hit ? this : run(f)) }); };
      for (const name of ['FuckAdBlock', 'BlockAdBlock', 'SniffAdBlock']) Object.defineProperty(window, name, { value: Fab });
      for (const name of ['fuckAdBlock', 'blockAdBlock', 'sniffAdBlock']) Object.defineProperty(window, name, { value: new Fab() });
    },
    'trusted-suppress-native-method'(path, signature = '', how = 'abort', stack = '') {
      const [owner, name] = resolve(path);
      const args_ = signature.split(/\s*\|\s*/).map((p) => (p === '' ? null : pattern(p.replace(/^(["'])(.*)\1$/, '$2')))), from = pattern(stack);
      wrap(owner, name, (fn, self, args) => {
        const hit = args_.length <= Math.max(1, args.length) && args_.every((re, i) => !re || re.test(typeof args[i] === 'object' && args[i] ? source(args[i]) : String(args[i])));
        if (!hit || (stack && !from.test(new Error().stack))) return Reflect.apply(fn, self, args);
        if (how === 'prevent') return undefined;
        return stop();
      });
    },
    'trusted-prevent-dom-bypass'(path, prop) {
      share('frame', path, prop, (props) => (fn, self, args) => {
        const result = Reflect.apply(fn, self, args);
        for (const el of args) {
          if (!(el instanceof HTMLElement) || !el.contentWindow) continue; // almost always: not a frame
          for (const prop of props.toReversed()) try {
            if (String(el.contentWindow) !== '[object Window]' || !/^(about:blank)?$/.test(el.getAttribute('src') ?? '')) continue;
            if (prop) { const [o, n] = resolve(prop); let w = el.contentWindow; for (const p of prop.split('.').slice(0, -1)) w = w[p]; w[n] = o[n]; }
            else Object.defineProperty(el, 'contentWindow', { value: window });
          } catch { /* another site */ }
        }
        return result;
      });
    },
  };

  // ---------- Run the rules of this site ----------

  const parts = location.hostname.split('.'), keys = [];
  for (let i = 0; i < parts.length; i++) {
    const s = parts.slice(i);
    keys.push(s.join('.'));
    if (s.length > 1) keys.push(s.slice(0, -1).join('.') + '.*');
    if (s.length > 2) keys.push(s.slice(0, -2).join('.') + '.*');
  }
  // Sites with the same rules stand together: ['a.com b.com', [numbers of the rules]].
  const own = (groups) => keys.flatMap((k) => groups.flatMap(([sites, numbers]) => (` ${sites} `.includes(` ${k} `) ? numbers : [])));
  const never = new Set(own(EXCEPT));
  if (never.has(-1)) return;
  for (const i of new Set(own(HOSTS))) {
    if (never.has(i)) continue;
    const [name, ...args] = RULES[i];
    try { S[name](...args); } catch { /* the other rules still work */ }
  }
})();
