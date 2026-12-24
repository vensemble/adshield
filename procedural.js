// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
'use strict';
// Filters that CSS alone cannot express, such as "a box that contains the word Sponsored".
// The function is inserted only into pages of sites that have such filters.
// A rule is a list of steps: ['css', selector], ['has-text', pattern], ['upward', n or selector], ...
function runProcedural(rules) {
  const pattern = (p) => {
    const m = /^\/(.+)\/([imsu]*)$/s.exec(p);
    return m ? new RegExp(m[1], m[2]) : new RegExp(p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  };
  const STEPS = {
    css: (s) => (els) => [...new Set(els.flatMap((el) => [...el.querySelectorAll(el === document ? s : `:scope${/^[\s>+~]/.test(s) ? '' : ' '}${s}`)]))],
    // The rest of a selector after a step: "div:has-text(ad) > a"
    is: (s) => (els) => els.filter((el) => el.matches(s)),
    'has-text': (s) => { const re = pattern(s); return (els) => els.filter((el) => re.test(el.textContent)); },
    'min-text-length': (n) => (els) => els.filter((el) => el.textContent.length >= n),
    'matches-path': (s) => { const re = pattern(s); return (els) => (re.test(location.pathname + location.search) ? els : []); },
    upward: (s) => (els) => [...new Set(els.map((el) => {
      if (!/^\d+$/.test(s)) return el.parentElement?.closest(s);
      for (let i = Number(s); i > 0 && el; i--) el = el.parentElement;
      return el;
    }).filter(Boolean))],
  };
  const ACTIONS = {
    hide: () => (el) => el.style.setProperty('display', 'none', 'important'),
    remove: () => (el) => el.remove(),
    'remove-class': (s) => { const re = pattern(s); return (el) => [...el.classList].filter((c) => c === s || (s[0] === '/' && re.test(c))).forEach((c) => el.classList.remove(c)); },
    'remove-attr': (s) => (el) => el.removeAttribute(s),
  };
  const ready = [];
  for (const { steps, action, value } of rules) {
    try { ready.push([steps.map(([name, arg]) => STEPS[name](arg)), ACTIONS[action](value)]); } catch { /* bad pattern */ }
  }
  let timer, last = 0;
  function run() {
    timer = undefined;
    last = performance.now();
    for (const [steps, act] of ready) {
      try { steps.reduce((els, step) => (els.length ? step(els) : els), [document]).forEach(act); } catch { /* bad selector */ }
    }
  }
  const soon = () => { timer ??= setTimeout(run, Math.max(20, 400 - (performance.now() - last))); };
  new MutationObserver(soon).observe(document, { childList: true, subtree: true });
  run();
}
