// xdelta(VCDIFF, RFC 3284) 풀기와 SHA-1. 브라우저 작업기와 Node 시험이 같은 파일을 씀. 바깥 라이브러리 없음.
'use strict';

// ---- 기본 명령표: [종류1, 길이1, 방식1, 종류2, 길이2, 방식2]. 종류 0 없음 · 1 ADD · 2 RUN · 3 COPY ----
const VCT = (() => {
  const t = [[2, 0, 0, 0, 0, 0]];
  for (let s = 0; s <= 17; s++) t.push([1, s, 0, 0, 0, 0]);
  for (let m = 0; m < 9; m++) { t.push([3, 0, m, 0, 0, 0]); for (let s = 4; s <= 18; s++) t.push([3, s, m, 0, 0, 0]); }
  for (let m = 0; m < 6; m++) for (let a = 1; a <= 4; a++) for (let c = 4; c <= 6; c++) t.push([1, a, 0, 3, c, m]);
  for (let m = 6; m < 9; m++) for (let a = 1; a <= 4; a++) t.push([1, a, 0, 3, 4, m]);
  for (let m = 0; m < 9; m++) t.push([3, 4, m, 1, 1, 0]);
  return t;
})();
const vcInt = (d, p) => { let v = 0; for (;;) { const b = d[p.i++]; v = v * 128 + (b & 127); if (b < 128) return v; } };

// 창 목록: 패치를 훑어 창마다 자리와 길이만 뽑음
function vcWindows(d) {
  if (d[0] !== 0xd6 || d[1] !== 0xc3 || d[2] !== 0xc4 || d[3] !== 0) throw new Error('not VCDIFF');
  const p = { i: 5 }, f = d[4]; if (f & 3) throw new Error('unsupported VCDIFF header');
  if (f & 4) { const n = vcInt(d, p); p.i += n; }
  const out = []; let to = 0;
  while (p.i < d.length) {
    const w = d[p.i++]; let srcLen = 0, src = 0; if (w & 2) throw new Error('unsupported VCDIFF window');
    if (w & 1) { srcLen = vcInt(d, p); src = vcInt(d, p); }
    const n = vcInt(d, p), end = p.i + n, len = vcInt(d, p); if (d[p.i++]) throw new Error('unsupported VCDIFF section');
    const dl = vcInt(d, p), il = vcInt(d, p), al = vcInt(d, p); let sum = null; if (w & 4) { sum = ((d[p.i] << 24) | (d[p.i + 1] << 16) | (d[p.i + 2] << 8) | d[p.i + 3]) >>> 0; p.i += 4; }
    const a = p.i, same = src === to && srcLen === len && dl === 0 && n < 40;   // 원본 그대로 베끼는 창
    out.push({ to, len, src, srcLen, data: d.subarray(a, a + dl), inst: d.subarray(a + dl, a + dl + il), addr: d.subarray(a + dl + il, end), sum, same }); to += len; p.i = end;
  }
  return { size: to, wins: out };
}
// 창 하나 풀기. S = 원본에서 읽은 srcLen 바이트
function vcDecode(w, S) {
  const T = new Uint8Array(w.len), D = w.data, I = w.inst, A = w.addr, ip = { i: 0 }, ap = { i: 0 }, near = [0, 0, 0, 0], same = new Float64Array(768), sl = S.length; let t = 0, dp = 0, nx = 0;
  const step = (k, size, m) => {
    if (!k) return; if (!size) size = vcInt(I, ip); if (t + size > w.len) throw new Error('VCDIFF length');
    if (k === 1) { T.set(D.subarray(dp, dp + size), t); dp += size; t += size; }
    else if (k === 2) { T.fill(D[dp++], t, t + size); t += size; }
    else {
      let a; if (m === 0) a = vcInt(A, ap); else if (m === 1) a = sl + t - vcInt(A, ap); else if (m < 6) a = near[m - 2] + vcInt(A, ap); else a = same[(m - 6) * 256 + A[ap.i++]];
      near[nx] = a; nx = (nx + 1) & 3; same[a % 768] = a; if (a < 0 || a >= sl + t) throw new Error('VCDIFF address');
      if (a + size <= sl) { T.set(S.subarray(a, a + size), t); t += size; } else for (let i = 0; i < size; i++, a++, t++) T[t] = a < sl ? S[a] : T[a - sl];
    }
  };
  while (ip.i < I.length) { const c = VCT[I[ip.i++]]; step(c[0], c[1], c[2]); step(c[3], c[4], c[5]); }
  if (t !== w.len) throw new Error('VCDIFF size');
  if (w.sum !== null) { let a = 1, b = 0; for (let i = 0; i < t;) { const e = Math.min(t, i + 3800); for (; i < e; i++) { a += T[i]; b += a; } a %= 65521; b %= 65521; } if (((b << 16) | a) >>> 0 !== w.sum) throw new Error('VCDIFF checksum'); }
  return T;
}

// ---- SHA-1 (이어 넣기) ----
class Sha1 {
  constructor() { this.h = new Int32Array([0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0]); this.w = new Int32Array(80); this.b = new Uint8Array(64); this.n = 0; this.t = 0; }
  _blk(d, p) {
    const w = this.w, h = this.h;
    for (let i = 0; i < 16; i++, p += 4) w[i] = (d[p] << 24) | (d[p + 1] << 16) | (d[p + 2] << 8) | d[p + 3];
    for (let i = 16; i < 80; i++) { const x = w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16]; w[i] = (x << 1) | (x >>> 31); }
    let a = h[0], b = h[1], c = h[2], e = h[3], g = h[4];
    for (let i = 0; i < 80; i++) {
      const f = i < 20 ? ((b & c) | (~b & e)) + 0x5a827999 : i < 40 ? (b ^ c ^ e) + 0x6ed9eba1 : i < 60 ? ((b & c) | (b & e) | (c & e)) + 0x8f1bbcdc : (b ^ c ^ e) + 0xca62c1d6;
      const x = (((a << 5) | (a >>> 27)) + f + g + w[i]) | 0; g = e; e = c; c = (b << 30) | (b >>> 2); b = a; a = x;
    }
    h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + e) | 0; h[4] = (h[4] + g) | 0;
  }
  update(d) {
    let p = 0; this.t += d.length;
    if (this.n) { while (p < d.length && this.n < 64) this.b[this.n++] = d[p++]; if (this.n === 64) { this._blk(this.b, 0); this.n = 0; } }
    for (; p + 64 <= d.length; p += 64) this._blk(d, p);
    while (p < d.length) this.b[this.n++] = d[p++];
    return this;
  }
  hex() {
    const t = this.t, pad = new Uint8Array((this.n < 56 ? 64 : 128) - this.n); pad[0] = 0x80; const v = new DataView(pad.buffer);
    v.setUint32(pad.length - 8, Math.floor(t / 0x20000000)); v.setUint32(pad.length - 4, (t * 8) >>> 0); this.update(pad);
    return Array.from(this.h, (x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
}

if (typeof module !== 'undefined') module.exports = { vcWindows, vcDecode, Sha1 };
