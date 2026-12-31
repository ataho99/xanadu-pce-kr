// 작업기: 파일 알아보기 → 원본 확인 → 패치 풀기 → 결과 해시 확인. 앞에 vcdiff.js 가 붙어 한 덩어리로 들어간다. 바깥으로 나가는 요청 없음.
'use strict';
(function () {
  const post = (m) => self.postMessage(m), TMP = 'xanadu_kr_09.tmp', FOLDER = 'Kaze no Densetsu Xanadu (Japan) [KP v0.9.2]/';
  const SIZE = 628753104, SUB = 25663392, IN = '8e244da0235ff0dfee285e1cd8f62c706dd27283', OUT = '840d01b67f364e652ce80afef1c91eece7ba2b40', OLD9 = '1e2ec6e81c8846000bbd99f4f4d3ef202d7113ac', OLD91 = '0b0e01743a73a766e7baf8c4c2afc265c6d76064', MARK = { 'b795bf8ee7e471f3d2b7daa29ab7e08778a4a74b': 'diff', 'f5c3fe0a78b88836f2aa4ab702995f627a5da266': 'v091' };
  const HEAD = [3803 * 2352, 600 * 2352], KNOWN = { '2213f57ea9f68c8a488278dc69a45fe530b23476': 'orig', 'b099ee78171655bc30fecc9ace56fbbd9ea6eb61': 'v08', '6cd1cf20549478e0b2180eabaad60ef6a5549157': 'v09', '46d89dcb25356ceb9295891a07a09131b1efcdb8': 'v091' }, NOW = '0181129c67e2231b15f1f518a49646a08db7b29f';   // 첫 데이터 구간으로 판을 바로 알아봄
  class Stop extends Error { constructor(code) { super(code); this.code = code; } }
  let tick = 0; const prog = (phase, done, total) => { const n = Date.now(); if (n - tick > 120) { tick = n; post({ t: 'prog', phase, done, total }); } };
  const crcT = new Int32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; crcT[i] = c; }
  const crc = (c, d) => { for (let i = 0; i < d.length; i++) c = crcT[(c ^ d[i]) & 255] ^ (c >>> 8); return c; };
  const bytes = async (b, p, n) => new Uint8Array(await b.slice(p, p + n).arrayBuffer()), sha = (d) => new Sha1().update(d).hex(), ext = (n) => (/\.([^.]+)$/.exec(n) || ['', ''])[1].toLowerCase();

  async function listZip(f) {
    const tail = await bytes(f, Math.max(0, f.size - 65557), 65557), v = new DataView(tail.buffer); let e = tail.length - 22;
    while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Stop('zip');
    const n = v.getUint16(e + 10, true), cs = v.getUint32(e + 12, true), co = v.getUint32(e + 16, true), c = await bytes(f, co, cs), w = new DataView(c.buffer), out = [];
    for (let i = 0, p = 0; i < n && w.getUint32(p, true) === 0x02014b50; i++) {
      const m = w.getUint16(p + 10, true), z = w.getUint32(p + 20, true), u = w.getUint32(p + 24, true), a = w.getUint16(p + 28, true), b = w.getUint16(p + 30, true), k = w.getUint16(p + 32, true), h = w.getUint32(p + 42, true), nm = new TextDecoder().decode(c.subarray(p + 46, p + 46 + a)).split('/').pop();
      if (nm) out.push({ name: nm, size: u, open: async () => { const q = new DataView((await bytes(f, h, 30)).buffer), s = h + 30 + q.getUint16(26, true) + q.getUint16(28, true), part = f.slice(s, s + z); if (m === 0) return part.stream(); if (m === 8) return part.stream().pipeThrough(new DecompressionStream('deflate-raw')); throw new Stop('zip'); } });
      p += 46 + a + b + k;
    }
    return out;
  }
  // 무엇을 받았나: img 는 크기와 첫 데이터 구간으로, ccd · sub 는 이름과 크기로
  async function look(files) {
    const got = { img: null, ccd: null, sub: null, kind: '', wrong: '' };
    for (const f of files) {
      const h = await bytes(f, 0, 8), zip = h[0] === 0x50 && h[1] === 0x4b && h[2] === 3, items = zip ? await listZip(f) : [{ name: f.name, size: f.size, file: f, open: async () => f.stream() }];
      for (const it of items) {
        const x = ext(it.name);
        if (it.size === SIZE) { got.img = it; got.kind = ''; if (it.file) { const s = sha(await bytes(it.file, HEAD[0], HEAD[1])); got.kind = KNOWN[s] || 'diff'; if (got.kind === 'v09') got.kind = MARK[sha(await bytes(it.file, 8209 * 2352, 2352))] || 'v09'; if (got.kind === 'v091' && sha(await bytes(it.file, 4618 * 2352, 2352)) === NOW) got.kind = 'v092'; } }
        else if (x === 'ccd' && it.size < 65536) got.ccd = it; else if (x === 'sub' && it.size === SUB) got.sub = it;
        else if (!zip && String.fromCharCode(...h) === 'MComprHD') got.wrong = 'chd'; else if (x === 'bin' || x === 'cue') got.wrong = 'bin'; else if (x === 'xdelta') got.wrong = 'xdelta'; else if (x === 'img' || x === 'iso') got.wrong = 'size'; else if (!got.wrong) got.wrong = 'none';
      }
    }
    return got;
  }
  async function each(it, fn) { const r = (await it.open()).getReader(); let n = 0; for (;;) { const { done, value } = await r.read(); if (done) break; fn(value, n); n += value.length; } return n; }
  async function whole(it) { const o = new Uint8Array(it.size); await each(it, (d, n) => { if (n + d.length > o.length) throw new Stop('zip'); o.set(d, n); }); return o; }

  // 결과 zip: 누르지 않고 담음
  const enc = new TextEncoder(), TIME = (0x5d98 << 16) >>> 0;
  const head = (name, size, c) => { const nb = enc.encode(name), b = new Uint8Array(30 + nb.length), v = new DataView(b.buffer); v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, 0x800, true); v.setUint32(10, TIME, true); v.setUint32(14, c, true); v.setUint32(18, size, true); v.setUint32(22, size, true); v.setUint16(26, nb.length, true); b.set(nb, 30); return b; };
  const cent = (e) => { const nb = enc.encode(e.name), b = new Uint8Array(46 + nb.length), v = new DataView(b.buffer); v.setUint32(0, 0x02014b50, true); v.setUint16(4, 20, true); v.setUint16(6, 20, true); v.setUint16(8, 0x800, true); v.setUint32(12, TIME, true); v.setUint32(16, e.crc, true); v.setUint32(20, e.size, true); v.setUint32(24, e.size, true); v.setUint16(28, nb.length, true); v.setUint32(42, e.at, true); b.set(nb, 46); return b; };

  async function run(msg) {
    const t0 = Date.now(), g = await look(msg.files); if (!g.img) throw new Stop('missing'); if (g.kind && g.kind !== 'orig') throw new Stop(g.kind);
    const pk = new Uint8Array(await new Response(new Blob([Uint8Array.from(atob(msg.pkg), (c) => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), vc = vcWindows(pk); if (vc.size !== SIZE) throw new Stop('result');
    let root; try { root = await navigator.storage.getDirectory(); } catch (e) { throw new Stop('opfs'); }
    try { await root.removeEntry(TMP); } catch (e) { }
    let h; try { h = await (await root.getFileHandle(TMP, { create: true })).createSyncAccessHandle(); } catch (e) { throw new Stop('opfs'); }
    try {
      h.truncate(0); const set = !!(g.ccd && g.sub), nm = FOLDER + (set ? g.ccd.name.replace(/\.[^.]+$/, '') + '.img' : ''), at = set ? head(nm, 0, 0).length : 0, s1 = new Sha1();
      const n1 = await each(g.img, (d, n) => { h.write(d, { at: at + n }); s1.update(d); prog('copy', n + d.length, SIZE); }), x = s1.hex(); if (x === OUT) throw new Stop('v092'); if (x === OLD91) throw new Stop('v091'); if (x === OLD9) throw new Stop('v09'); if (n1 !== SIZE || x !== IN) throw new Stop('diff');
      post({ t: 'ok' });
      // 바뀌는 창은 멀리 앞쪽 원본까지 보므로, 다 푼 다음에 한꺼번에 적는다
      const todo = vc.wins.filter((w) => !w.same), made = []; todo.forEach((w, i) => { const S = new Uint8Array(w.srcLen); if (h.read(S, { at: at + w.src }) !== w.srcLen) throw new Stop('result'); made.push([w.to, vcDecode(w, S)]); prog('patch', i + 1, todo.length); });
      for (const [p, d] of made) h.write(d, { at: at + p }); made.length = 0;
      const s2 = new Sha1(), buf = new Uint8Array(4 << 20); let c = -1; for (let p = 0; p < SIZE;) { const v = buf.subarray(0, Math.min(buf.length, SIZE - p)); h.read(v, { at: at + p }); s2.update(v); if (set) c = crc(c, v); p += v.length; prog('verify', p, SIZE); }
      if (s2.hex() !== OUT) throw new Stop('result');
      let end = at + SIZE; if (set) {
        const ent = [{ name: nm, size: SIZE, crc: ~c >>> 0, at: 0 }]; h.write(head(nm, SIZE, ~c >>> 0), { at: 0 });
        for (const it of [g.ccd, g.sub]) { const d = await whole(it), k = ~crc(-1, d) >>> 0, b = head(FOLDER + it.name, d.length, k); h.write(b, { at: end }); h.write(d, { at: end + b.length }); ent.push({ name: FOLDER + it.name, size: d.length, crc: k, at: end }); end += b.length + d.length; }
        const cs = end; for (const e of ent) { const b = cent(e); h.write(b, { at: end }); end += b.length; }
        const z = new Uint8Array(22), v = new DataView(z.buffer); v.setUint32(0, 0x06054b50, true); v.setUint16(8, ent.length, true); v.setUint16(10, ent.length, true); v.setUint32(12, end - cs, true); v.setUint32(16, cs, true); h.write(z, { at: end }); end += 22;
      }
      h.truncate(end); h.flush(); h.close();
      post({ t: 'done', tmp: TMP, name: set ? FOLDER.slice(0, -1) + '.zip' : g.img.name, size: end, set, sha1: OUT, sec: Math.round((Date.now() - t0) / 1000) });
    } catch (e) { try { h.close(); } catch (x) { } try { await root.removeEntry(TMP); } catch (x) { } throw e; }
  }
  self.onmessage = (ev) => {
    const m = ev.data, fail = (e) => post({ t: 'err', code: e instanceof Stop ? e.code : e && e.name === 'QuotaExceededError' ? 'space' : 'other', text: String(e && e.message || e) });
    if (m.t === 'clean') (async () => { try { await (await navigator.storage.getDirectory()).removeEntry(TMP); } catch (e) { } post({ t: 'cleaned' }); })();
    else if (m.t === 'check') look(m.files).then((g) => post({ t: 'found', img: !!g.img, ccd: !!g.ccd, sub: !!g.sub, kind: g.kind, wrong: g.wrong }), fail);
    else run(m).catch(fail);
  };
})();