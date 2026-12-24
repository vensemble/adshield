// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
// Runs in the Twitch page itself and keeps ads out of live streams. Twitch puts them into the video on its
// server, so there is no ad request to block. The player asks for a new list of video pieces every two seconds,
// and an ad is visible in that list:
// 1. a list without ads passes unchanged;
// 2. when an ad starts, the same channel is opened a second time, signed out and as another kind of player.
//    Ads are given to each viewing session separately, so the second one is usually clean. Its list is shown;
// 3. if all of them have ads, the ad pieces are cut out, and the picture waits for the stream.
// Twitch numbers the pieces of every session in its own way. They are numbered by the stream instead, so the
// player goes from one session to another without a reload.
// The method of spare sessions comes from TwitchAdSolutions by pixeltris, ryanbr and contributors (MIT License):
// https://github.com/pixeltris/TwitchAdSolutions - the code here is written for AdShield.
(() => {
  'use strict';

  // This function is copied into the worker of the player, where the lists are downloaded.
  function inWorker() {
    // Kinds of players in the order they are tried. The last one is always clean so far, but only 360p.
    const KINDS = [['popout', 'web'], ['site', 'web'], ['mobile_web', 'web'], ['site', 'ios'], ['embed', 'web'], ['autoplay', 'android']];
    const CLIENT = 'kimne78kx3ncx6brgo4mv6wki5h1ko'; // the public id of the Twitch website
    const QUERY = 'query PlaybackAccessToken_Template($login: String!, $playerType: String!, $platform: String!) '
      + '{ streamPlaybackAccessToken(channelName: $login, params: {platform: $platform, playerBackend: "mediaplayer", playerType: $playerType}) { value signature } }';
    const ONE_REQUEST = 3000, ALL_REQUESTS = 5000; // ms: the player must not wait longer for its list
    const REST_AD = 8000, REST_ERROR = 60000; // ms until a session with an ad or an error is tried again
    const EMPTY_PAUSE = 1000; // ms: the player asks again at once when a list is empty
    const MAX_KNOWN = 300;

    const load = self.fetch; // the original one
    const random = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
    const known = new Map(); // address of a list -> the channel and the quality it belongs to

    const hasAds = (list) => list.includes('stitched-ad');
    const tag = (text, name) => new RegExp(`^#EXT-X-${name}:(.*)$`, 'm').exec(text)?.[1];

    // ---------- Lists of qualities ----------

    function readQualities(text) {
      const found = [];
      let info = '';
      for (const line of text.split('\n')) {
        if (line.startsWith('#EXT-X-STREAM-INF:')) info = line;
        else if (info && line.startsWith('https:')) {
          const get = (re) => re.exec(info)?.[1] ?? '';
          found.push({
            url: line.trim(), id: get(/STABLE-VARIANT-ID="([^"]*)"/), height: Number(get(/RESOLUTION=\d+x(\d+)/)),
            fps: Math.round(Number(get(/FRAME-RATE=([\d.]+)/))), codec: get(/CODECS="(\w+)/),
          });
          info = '';
        }
      }
      return found;
    }
    // The same quality in another session, or the closest one. A player that was set up for one codec stays with it.
    function closest(list, wanted) {
      const distance = (q) => (q.codec === wanted.codec ? 0 : 1e6) + Math.abs(q.height - wanted.height) * 100 + Math.abs(q.fps - wanted.fps) + (q.id === wanted.id ? 0 : 1);
      return list.reduce((best, q) => (!best || distance(q) < distance(best) ? q : best), null);
    }

    // ---------- Lists of video pieces ----------

    // Number of the first live piece within the whole stream: the same in every session.
    function renumber(list) {
      const number = tag(list, 'TWITCH-LIVE-SEQUENCE');
      return number ? list.replace(/^#EXT-X-MEDIA-SEQUENCE:.*$/m, `#EXT-X-MEDIA-SEQUENCE:${number}`) : list;
    }

    // Leaves only the live pieces after the last ad, or those before it while the ad is still running.
    function cutAds(list) {
      const head = [], parts = [[]];
      let own = [], date = 0, init = '';
      for (const line of list.split('\n')) {
        if (/^#EXT-X-(VERSION|TARGETDURATION|MEDIA-SEQUENCE|TWITCH-(LIVE-SEQUENCE|ELAPSED-SECS|TOTAL-SECS))/.test(line) || line === '#EXTM3U') head.push(line);
        else if (line.startsWith('#EXT-X-MAP:')) init = line;
        else if (line.startsWith('#EXT-X-TWITCH-PREFETCH:')) parts.at(-1).push({ lines: [line], date: Infinity });
        else if (line.startsWith('#EXT-X-PROGRAM-DATE-TIME:')) { date = Date.parse(line.slice(25)); own.push(line); }
        else if (line.startsWith('#EXTINF:')) own.push(line);
        else if (line.startsWith('https:')) {
          const live = own.some((l) => /^#EXTINF:[\d.]+,live/.test(l));
          if (live) parts.at(-1).push({ lines: [...(init ? [init] : []), ...own, line], date });
          else if (parts.at(-1).length) parts.push([]);
          own = [];
          if (live) init = '';
        }
      }
      const isPiece = (p) => p.date !== Infinity;
      const first = parts[0].find(isPiece);
      const part = parts.findLast((p) => p.some(isPiece));
      if (!part) return null;
      const start = part.find(isPiece);
      const length = Number(/#EXTINF:([\d.]+)/.exec(start.lines.join('\n'))[1]) || 2;
      const number = Number(tag(list, 'TWITCH-LIVE-SEQUENCE') ?? tag(list, 'MEDIA-SEQUENCE')) + Math.round((start.date - first.date) / 1000 / length);
      return [...head.map((l) => (l.startsWith('#EXT-X-MEDIA-SEQUENCE:') ? `#EXT-X-MEDIA-SEQUENCE:${number}` : l)), ...part.flatMap((p) => p.lines), ''].join('\n');
    }
    const emptyList = (list) => `#EXTM3U\n#EXT-X-VERSION:${tag(list, 'VERSION') ?? 3}\n#EXT-X-TARGETDURATION:${tag(list, 'TARGETDURATION') ?? 6}\n#EXT-X-MEDIA-SEQUENCE:0\n`;

    // ---------- A second session of the same channel ----------

    async function getText(url, options) {
      const answer = await load(url, { ...options, credentials: 'omit', signal: AbortSignal.timeout(ONE_REQUEST) });
      if (!answer.ok) throw new Error(String(answer.status));
      return answer.text();
    }
    async function openSession(channel, [playerType, platform]) {
      const answer = JSON.parse(await getText('https://gql.twitch.tv/gql', {
        method: 'POST',
        headers: { 'Client-ID': CLIENT, 'X-Device-Id': random(), 'Content-Type': 'text/plain; charset=UTF-8' },
        body: JSON.stringify({ operationName: 'PlaybackAccessToken_Template', query: QUERY, variables: { login: channel.name, playerType, platform } }),
      }));
      const token = answer.data.streamPlaybackAccessToken;
      const url = new URL(channel.address); // the same settings of the player, but nothing that names the first session
      url.searchParams.delete('parent_domains');
      url.searchParams.set('play_session_id', random());
      url.searchParams.set('p', String(Math.floor(Math.random() * 1e7)));
      url.searchParams.set('sig', token.signature);
      url.searchParams.set('token', token.value);
      return readQualities(await getText(url.href));
    }
    // One attempt with one kind of player. Returns a list without ads or nothing.
    async function tryKind(channel, kind, quality) {
      const name = kind.join('/');
      let session = channel.sessions.get(name);
      if (session?.restUntil > Date.now()) return null;
      if (!session) channel.sessions.set(name, session = { restUntil: 0 });
      try {
        session.qualities ??= await openSession(channel, kind);
        const list = await getText(closest(session.qualities, quality).url);
        if (!hasAds(list)) return list;
        session.restUntil = Date.now() + REST_AD; // stays open: its own ad will be over soon
      } catch {
        // An old session may have ended: the next attempt opens a new one. A new one that fails is left alone for a while.
        session.restUntil = session.worked ? 0 : Date.now() + REST_ERROR;
        session.qualities = undefined;
        session.worked = false;
      }
      return null;
    }
    async function findClean(channel, quality) {
      const end = Date.now() + ALL_REQUESTS;
      // The one that is already on the screen comes first.
      for (const kind of [channel.kind, ...KINDS.filter((k) => k !== channel.kind)]) {
        if (!kind) continue;
        if (Date.now() > end) break;
        const list = await tryKind(channel, kind, quality);
        if (!list) continue;
        channel.kind = kind;
        channel.sessions.get(kind.join('/')).worked = true;
        return list;
      }
      channel.kind = null;
      return null;
    }

    // ---------- Requests of the player ----------

    function changed(answer, text) {
      const own = new Response(text, { status: answer.status, statusText: answer.statusText, headers: answer.headers });
      Object.defineProperty(own, 'url', { value: answer.url });
      return own;
    }
    async function onQualities(address, answer) {
      const name = /\/channel\/hls\/([^/]+)\.m3u8/.exec(address.pathname)[1];
      const channel = { name: decodeURIComponent(name), address: address.href, sessions: new Map(), kind: null, last: null };
      for (const q of readQualities(await answer.clone().text())) known.set(q.url, { channel, quality: q });
      for (const old of known.keys()) { if (known.size <= MAX_KNOWN) break; known.delete(old); }
      return answer;
    }
    async function onList({ channel, quality }, answer) {
      const list = await answer.clone().text();
      let clean = list;
      if (hasAds(list)) {
        clean = await findClean(channel, quality);
        if (!clean) {
          const rest = cutAds(list) ?? channel.last; // the last good list again: the player sees nothing new in it and waits
          if (rest) return rest;
          await new Promise((done) => { setTimeout(done, EMPTY_PAUSE); });
          return emptyList(list);
        }
      } else channel.kind = null;
      return (channel.last = renumber(clean));
    }

    self.fetch = new Proxy(load, {
      async apply(fn, self, args) {
        const answer = await Reflect.apply(fn, self, args);
        if (!answer.ok) return answer;
        try {
          const address = new URL(args[0]?.url ?? args[0]);
          if (address.hostname === 'usher.ttvnw.net' && address.pathname.includes('/channel/hls/')) return await onQualities(address, answer);
          const place = known.get(address.href);
          return place ? changed(answer, await onList(place, answer)) : answer;
        } catch { return answer; /* shown as it is */ }
      },
    });
  }

  // ---------- Adding the function to the worker ----------

  // The player starts its worker from a tiny blob that loads the real script.
  function readBlob(address) {
    const request = new XMLHttpRequest();
    request.open('GET', address, false);
    request.send();
    return request.responseText;
  }
  // A Proxy keeps toString() native, so the page cannot tell that the class was changed.
  window.Worker = new Proxy(window.Worker, {
    construct(Original, args, target) {
      try {
        const address = String(args[0]);
        if (address.startsWith('blob:')) {
          const code = readBlob(address);
          if (code.includes('wasmworker')) {
            args = [URL.createObjectURL(new Blob([`(${inWorker})();\n`, code], { type: 'text/javascript' })), ...args.slice(1)];
          }
        }
      } catch { /* started as it is */ }
      return Reflect.construct(Original, args, target);
    },
  });

  // ---------- Sponsors in the answers of Twitch ----------

  const isObject = (v) => typeof v === 'object' && v !== null;
  const CLEANERS = {
    // The sponsor of a channel: a banner over the video, a ribbon and a box above the chat. Most channels have none (null).
    ChannelSkins: (data) => { if (data.channel?.sponsorships) data.channel.sponsorships = null; },
    // Paid places among the streams of the home page.
    FeaturedContentCarouselStreams: (data) => {
      if (Array.isArray(data.featuredStreams)) data.featuredStreams = data.featuredStreams.filter((s) => !s?.isSponsored);
    },
    Shelves: (data) => {
      for (const { node } of data.shelves?.edges ?? []) {
        if (Array.isArray(node?.content?.edges)) node.content.edges = node.content.edges.filter((e) => e?.sourceType !== 'SPONSORED' && !e?.promotionsCampaignID);
      }
    },
  };
  function clean(answer) {
    for (const part of Array.isArray(answer) ? answer : [answer]) {
      const name = part?.extensions?.operationName;
      if (!isObject(part?.data) || !Object.hasOwn(CLEANERS, name)) continue;
      try { CLEANERS[name](part.data); } catch { /* unknown format: left as it is */ }
    }
    return answer;
  }
  Response.prototype.json = new Proxy(Response.prototype.json, { apply: (fn, self, args) => Reflect.apply(fn, self, args).then(clean) });
})();
