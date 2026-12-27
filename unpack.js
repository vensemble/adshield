// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
'use strict';
// Unpacks the built-in lists. They are ordinary .lzma files, a sixth smaller than gzip, but browsers cannot read them.
// To look inside: python -c "import lzma; print(lzma.open('data/rules.lzma', 'rt', encoding='utf-8').read())"
// Written after the public LZMA specification by Igor Pavlov.
class Unpacker {
  constructor(packed) {
    const view = new DataView(packed.buffer, packed.byteOffset);
    const p = packed[0];
    this.literalBits = p % 9;
    this.literalPlace = (1 << Math.trunc(p / 9) % 5) - 1;
    this.placeMask = (1 << Math.trunc(p / 45)) - 1;
    this.out = new Uint8Array(4 * packed.length); // grows when needed: the file does not tell its unpacked size, but marks the end
    this.at = 0;
    this.done = false;
    this.input = packed;
    this.next = 18;
    this.range = -1; // both are unsigned 32-bit numbers in signed variables, which are much faster
    this.code = view.getInt32(14);
    this.state = 0;
    this.last = [0, 0, 0, 0]; // the distances used last
    const table = (n) => new Uint16Array(n).fill(1024);
    const lengths = () => ({ choice: table(2), low: table(128), middle: table(128), high: table(256) });
    this.isMatch = table(192);
    this.isRepeat = table(12);
    this.repeat0 = table(12);
    this.repeat0Long = table(192);
    this.repeat1 = table(12);
    this.repeat2 = table(12);
    this.literals = table(0x300 << (this.literalBits + Math.trunc(p / 9) % 5));
    this.slots = table(256);
    this.special = table(128);
    this.align = table(16);
    this.matchLength = lengths();
    this.repeatLength = lengths();
  }

  bit(table, i) {
    const chance = table[i], bound = Math.imul(this.range >>> 11, chance);
    let bit;
    if ((this.code ^ 0x80000000) < (bound ^ 0x80000000)) {
      this.range = bound;
      table[i] = chance + ((2048 - chance) >> 5);
      bit = 0;
    } else {
      this.range = (this.range - bound) | 0;
      this.code = (this.code - bound) | 0;
      table[i] = chance - (chance >> 5);
      bit = 1;
    }
    if ((this.range & 0xff000000) === 0) {
      this.range <<= 8;
      this.code = (this.code << 8) | this.input[this.next++];
    }
    return bit;
  }
  // A number of several bits, the highest first. "from" is the start of its tree in the table.
  tree(table, from, bits) {
    let m = 1;
    for (let i = 0; i < bits; i++) m = (m << 1) | this.bit(table, from + m);
    return m - (1 << bits);
  }
  // The same, the lowest bit first.
  reverseTree(table, from, bits) {
    let m = 1, value = 0;
    for (let i = 0; i < bits; i++) {
      const bit = this.bit(table, from + m);
      m = (m << 1) | bit;
      value |= bit << i;
    }
    return value;
  }
  plainBits(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      this.range >>>= 1;
      const bit = (this.code ^ 0x80000000) >= (this.range ^ 0x80000000) ? 1 : 0;
      if (bit) this.code = (this.code - this.range) | 0;
      if ((this.range & 0xff000000) === 0) {
        this.range <<= 8;
        this.code = (this.code << 8) | this.input[this.next++];
      }
      value = (value << 1) | bit;
    }
    return value;
  }
  length(from, place) {
    if (!this.bit(from.choice, 0)) return 2 + this.tree(from.low, place << 3, 3);
    if (!this.bit(from.choice, 1)) return 10 + this.tree(from.middle, place << 3, 3);
    return 18 + this.tree(from.high, 0, 8);
  }
  distance(length) {
    const slot = this.tree(this.slots, Math.min(length - 2, 3) << 6, 6);
    if (slot < 4) return slot;
    const bits = (slot >> 1) - 1, start = (2 | (slot & 1)) << bits;
    if (slot < 14) return start + this.reverseTree(this.special, start - slot, bits);
    return start + (this.plainBits(bits - 4) << 4) + this.reverseTree(this.align, 0, 4);
  }
  literal() {
    const { out, at, literals } = this;
    const before = at ? out[at - 1] : 0;
    const from = 0x300 * (((at & this.literalPlace) << this.literalBits) + (before >> (8 - this.literalBits)));
    let m = 1;
    if (this.state >= 7) {
      let expected = out[at - this.last[0] - 1];
      while (m < 256) {
        const wanted = (expected >> 7) & 1;
        expected <<= 1;
        const bit = this.bit(literals, from + ((1 + wanted) << 8) + m);
        m = (m << 1) | bit;
        if (bit !== wanted) break;
      }
    }
    while (m < 256) m = (m << 1) | this.bit(literals, from + m);
    out[this.at++] = m;
    this.state = this.state < 4 ? 0 : this.state < 10 ? this.state - 3 : this.state - 6;
  }
  // Unpacks about "amount" bytes more. Returns false when everything is done.
  run(amount) {
    const end = this.at + amount, { last } = this;
    if (this.out.length < end + 300) { // the longest repetition has 273 bytes
      const larger = new Uint8Array(2 * this.out.length + amount + 300);
      larger.set(this.out);
      this.out = larger;
    }
    const { out } = this;
    while (this.at < end) {
      if (this.next > this.input.length + 5) throw new Error('damaged file');
      const place = this.at & this.placeMask, { state } = this;
      if (!this.bit(this.isMatch, (state << 4) + place)) { this.literal(); continue; }
      let length;
      if (!this.bit(this.isRepeat, state)) {
        length = this.length(this.matchLength, place);
        last.pop();
        last.unshift(this.distance(length));
        if (last[0] === -1) { this.done = true; return false; } // the mark at the end
        this.state = state < 7 ? 7 : 10;
      } else {
        if (!this.bit(this.repeat0, state)) {
          if (!this.bit(this.repeat0Long, (state << 4) + place)) {
            this.state = state < 7 ? 9 : 11;
            out[this.at] = out[this.at - last[0] - 1];
            this.at++;
            continue;
          }
        } else {
          const n = !this.bit(this.repeat1, state) ? 1 : 2 + this.bit(this.repeat2, state);
          last.unshift(...last.splice(n, 1));
        }
        length = this.length(this.repeatLength, place);
        this.state = state < 7 ? 8 : 11;
      }
      const back = last[0] + 1;
      if (back < 1 || back > this.at) throw new Error('damaged file');
      for (let i = 0; i < length; i++) out[this.at + i] = out[this.at + i - back];
      this.at += length;
    }
    return true;
  }
}

// Works in short pieces, so that pages opened meanwhile get their answers.
async function unpack(buffer) {
  const work = new Unpacker(new Uint8Array(buffer));
  while (work.run(20000)) await breathe();
  return new TextDecoder().decode(work.out.subarray(0, work.at));
}
