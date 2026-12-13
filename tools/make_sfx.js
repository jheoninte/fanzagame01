#!/usr/bin/env node
/* 効果音ジェネレータ: node tools/make_sfx.js
 * FM ベル / フィルタ付きノイズ / スウィープ / 簡易リバーブを重ねて assets/audio/sfx_*.wav (44.1kHz 16bit mono) を書き出す。
 * 外部素材・外部ツール不要 (著作権フリー)。差し替えたい場合は同名の mp3 等を置けば優先されます (wav と同名なら mp3 が優先)。
 */
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'assets', 'audio');
const SR = 44100, TAU = Math.PI * 2;

let seed = 12345;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const buf = sec => new Float32Array(Math.ceil(sec * SR));
function mix(dst, src, at, gain) {
  const o = Math.round(at * SR);
  for (let i = 0; i < src.length && o + i < dst.length; i++) dst[o + i] += src[i] * (gain === undefined ? 1 : gain);
}
// FM ベル (キラッとした音)。ratio=変調比、index=変調の深さ、dec=減衰の速さ
function fm(freq, dur, o = {}) {
  const { ratio = 2, index = 2, dec = 6, att = 0.002, amp = 0.5, sine = 0.35 } = o;
  const n = Math.ceil(dur * SR), out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR, env = Math.min(1, t / att) * Math.exp(-dec * t), id = index * Math.exp(-dec * 1.4 * t);
    out[i] = amp * env * (Math.sin(TAU * freq * t + id * Math.sin(TAU * freq * ratio * t)) + sine * Math.sin(TAU * freq * 2 * t) * Math.exp(-dec * 2 * t));
  }
  return out;
}
const noise = dur => { const b = buf(dur); for (let i = 0; i < b.length; i++) b[i] = rnd() * 2 - 1; return b; };
// ステートバリアブルフィルタ。cut は時間(秒)→Hz。mode: low | band | high
function svf(x, cut, q, mode) {
  let lo = 0, bd = 0; const out = new Float32Array(x.length), q1 = 1 / q;
  for (let i = 0; i < x.length; i++) {
    const f = 2 * Math.sin(Math.PI * Math.min(cut(i / SR), SR * 0.22) / SR);
    lo += f * bd; const hi = x[i] - lo - q1 * bd; bd += f * hi;
    out[i] = mode === 'low' ? lo : mode === 'band' ? bd : hi;
  }
  return out;
}
const shape = (x, fn) => { for (let i = 0; i < x.length; i++) x[i] *= fn(i / SR); return x; };
// 鋸波 (デチューン可) → ローパスでブラス/パッド風に
function saw(freq, dur, detune = 0) {
  const n = Math.ceil(dur * SR), out = new Float32Array(n), f = freq * Math.pow(2, detune / 1200);
  let ph = rnd();
  for (let i = 0; i < n; i++) { out[i] = ph * 2 - 1; ph += f / SR; if (ph >= 1) ph -= 1; }
  return out;
}
function sine(freqFn, dur) {
  const n = Math.ceil(dur * SR), out = new Float32Array(n); let ph = 0;
  for (let i = 0; i < n; i++) { ph += TAU * freqFn(i / SR) / SR; out[i] = Math.sin(ph); }
  return out;
}
// シュレーダー式リバーブ (ドライ + ウェット)
function reverb(x, amount, size = 1) {
  const combs = [1557, 1617, 1491, 1422, 1277, 1356].map(d => Math.round(d * size * SR / 44100));
  const wet = new Float32Array(x.length), fb = 0.84, damp = 0.3;
  for (const d of combs) {
    const b = new Float32Array(d); let idx = 0, lp = 0;
    for (let i = 0; i < x.length; i++) { const y = b[idx]; lp = y * (1 - damp) + lp * damp; b[idx] = x[i] + lp * fb; idx = (idx + 1) % d; wet[i] += y; }
  }
  for (const d0 of [225, 556, 441]) {
    const d = Math.round(d0 * SR / 44100), b = new Float32Array(d); let idx = 0;
    for (let i = 0; i < x.length; i++) { const bb = b[idx], y = -wet[i] + bb; b[idx] = wet[i] + bb * 0.5; wet[i] = y; idx = (idx + 1) % d; }
  }
  const out = new Float32Array(x.length);
  for (let i = 0; i < x.length; i++) out[i] = x[i] + wet[i] * amount * 0.18;
  return out;
}
function master(x, peak) {
  let mx = 0; for (const v of x) mx = Math.max(mx, Math.abs(v));
  const g = peak / (mx || 1), fade = Math.round(0.03 * SR);
  for (let i = 0; i < x.length; i++) {
    let v = x[i] * g; v = Math.tanh(v * 1.1) / Math.tanh(1.1);         // ソフトクリップ
    if (i > x.length - fade) v *= (x.length - i) / fade;
    x[i] = v;
  }
  // 末尾の無音を切り詰め
  let end = x.length; while (end > 1 && Math.abs(x[end - 1]) < 0.0008) end--;
  return x.subarray(0, Math.min(x.length, end + Math.round(0.02 * SR)));
}
function wav(x) {
  const n = x.length, b = Buffer.alloc(44 + n * 2);
  b.write('RIFF'); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(x[i] * 32767))), 44 + i * 2);
  return b;
}
const F = { C4: 261.63, E4: 329.63, G4: 392, C5: 523.25, E5: 659.25, G5: 783.99, C6: 1046.5, E6: 1318.5, G6: 1568, C7: 2093, E7: 2637, G7: 3136 };
const thump = (f0, f1, dur, amp, dec) => shape(sine(t => f1 + (f0 - f1) * Math.exp(-t * 28), dur), t => amp * Math.exp(-dec * t));
const swell = (dur, f0, f1, q, amp) => {
  const n = noise(dur);
  return shape(svf(n, t => f0 * Math.pow(f1 / f0, t / dur), q, 'band'), t => amp * Math.sin(Math.PI * Math.min(1, t / dur) * 0.5) * Math.min(1, (dur - t) / 0.03 + 0.0));
};
const sparkles = (b, from, to, count, amp) => { for (let k = 0; k < count; k++) mix(b, fm(3000 + rnd() * 3500, 0.3, { ratio: 3.01, index: 1, dec: 14, amp }), from + rnd() * (to - from)); };

const S = {};

// ボタン: 短い「ぽっ」
S.sfx_tap = () => {
  const b = buf(0.14);
  mix(b, shape(sine(t => 420 + 700 * Math.exp(-t * 60), 0.12), t => Math.exp(-t * 38)), 0, 0.8);
  mix(b, shape(svf(noise(0.02), () => 3500, 0.8, 'high'), t => Math.exp(-t * 350)), 0, 0.25);
  return master(b, 0.5);
};
// 選択: 明るい2音の「ぴこん」
S.sfx_select = () => {
  const b = buf(0.6);
  mix(b, fm(F.G6, 0.3, { ratio: 2, index: 1.2, dec: 14, amp: 0.5 }), 0);
  mix(b, fm(F.C7, 0.4, { ratio: 2, index: 1.2, dec: 11, amp: 0.5 }), 0.055);
  return master(reverb(b, 0.5, 0.7), 0.6);
};
// ウィンドウ表示: 空気が上がるスウッシュ + ベル
S.sfx_open = () => {
  const b = buf(1.1);
  mix(b, swell(0.28, 300, 4200, 2.2, 0.8), 0);
  mix(b, fm(F.E6, 0.6, { ratio: 3, index: 1.6, dec: 8, amp: 0.5 }), 0.2);
  mix(b, fm(F.G6, 0.6, { ratio: 3, index: 1.6, dec: 8, amp: 0.35 }), 0.26);
  return master(reverb(b, 0.8), 0.68);
};
// 決定/成功: 3音のチャイム (メジャーコード)
S.sfx_ok = () => {
  const b = buf(1.8);
  [[F.C6, 0], [F.E6, 0.075], [F.G6, 0.15]].forEach(([f, at]) => mix(b, fm(f, 1.3, { ratio: 3, index: 1.8, dec: 4.5, amp: 0.5 }), at));
  mix(b, fm(F.C5, 0.8, { ratio: 1, index: 0.4, dec: 7, amp: 0.3 }), 0);
  return master(reverb(b, 1.0), 0.8);
};
// 大成功: ファンファーレ・アルペジオ + コード + キラキラ
S.sfx_great = () => {
  const b = buf(3.4);
  mix(b, thump(110, 45, 0.4, 0.9, 7), 0);
  [F.C6, F.E6, F.G6, F.C7, F.E7].forEach((f, i) => mix(b, fm(f, 1.8, { ratio: 3, index: 2.2, dec: 3.2, amp: 0.55 }), i * 0.07));
  // 持続コード (C E G C)
  const chord = buf(2.2);
  [F.C5, F.E5, F.G5, F.C6].forEach(f => { mix(chord, saw(f, 2.2, -7), 0, 0.3); mix(chord, saw(f, 2.2, 7), 0, 0.3); });
  const pad = svf(chord, t => 900 + 2600 * Math.exp(-t * 2.5), 0.9, 'low');
  mix(b, shape(pad, t => Math.min(1, t / 0.03) * Math.exp(-1.6 * t)), 0.2, 0.55);
  mix(b, svf(noise(1.8), () => 6500, 0.7, 'high').map((v, i) => v * Math.exp(-i / SR * 2.4) * 0.22), 0.05);
  sparkles(b, 0.25, 1.8, 16, 0.12);
  return master(reverb(b, 1.3, 1.15), 0.9);
};
// 失敗: 沈む2音 (ワウ) + 小さなドスン
S.sfx_fail = () => {
  const b = buf(1.6);
  const n1 = svf(saw(F.G4, 0.5, 0), t => 2600 * Math.exp(-t * 6) + 350, 1.2, 'low');
  const n2 = svf(saw(293.66, 1.0, 0), t => 2200 * Math.exp(-t * 4) + 300, 1.2, 'low');
  mix(b, shape(n1, t => Math.min(1, t / 0.01) * Math.exp(-4 * t)), 0, 0.55);
  mix(b, shape(n2, t => Math.min(1, t / 0.01) * Math.exp(-3 * t)), 0.2, 0.6);
  mix(b, thump(130, 55, 0.3, 0.7, 12), 0.2);
  return master(reverb(b, 0.7, 0.9), 0.72);
};
// ライブ結果: クラッシュ + 歓声のうねり + ブラスのスタブ + キラキラ
S.sfx_live = () => {
  const b = buf(4.8);
  mix(b, thump(100, 40, 0.5, 1, 6), 0);
  mix(b, thump(100, 40, 0.5, 1, 6), 0.4);
  mix(b, shape(svf(noise(3.5), () => 5200, 0.6, 'high'), t => 0.45 * Math.exp(-1.6 * t)), 0);
  mix(b, shape(svf(noise(3.2), t => 900 + 700 * Math.sin(t * 2.2), 0.9, 'band'), t => 0.7 * Math.sin(Math.PI * Math.min(1, t / 3.2)) ** 1.6), 0.1);   // 歓声のうねり
  const brass = buf(2.4);
  [F.C4, F.E4, F.G4, F.C5].forEach(f => { [-9, 0, 9].forEach(d => mix(brass, saw(f, 2.4, d), 0, 0.22)); });
  const bp = svf(brass, t => 500 + 3800 * Math.min(1, t / 0.12) * Math.exp(-t * 1.2), 0.8, 'low');
  mix(b, shape(bp, t => Math.min(1, t / 0.025) * Math.exp(-1.1 * t)), 0.4, 0.6);
  [F.C6, F.E6, F.G6, F.C7, F.E7, F.G7].forEach((f, i) => mix(b, fm(f, 2.0, { ratio: 3, index: 2, dec: 2.8, amp: 0.4 }), 0.4 + i * 0.07));
  sparkles(b, 0.6, 3.2, 26, 0.1);
  return master(reverb(b, 1.5, 1.3), 0.92);
};
// ゲーム開始: 上昇スウィープ → 決めのヒット
S.sfx_start = () => {
  const b = buf(2.6);
  mix(b, swell(0.55, 180, 6000, 1.6, 0.9), 0);
  mix(b, thump(105, 42, 0.5, 0.9, 6), 0.55);
  [F.C6, F.G6, F.C7, F.E7].forEach((f, i) => mix(b, fm(f, 1.8, { ratio: 3, index: 2.2, dec: 3.4, amp: 0.5 }), 0.55 + i * 0.045));
  const chord = buf(1.6);
  [F.C5, F.G5, F.C6].forEach(f => { mix(chord, saw(f, 1.6, -6), 0, 0.3); mix(chord, saw(f, 1.6, 6), 0, 0.3); });
  mix(b, shape(svf(chord, t => 700 + 2200 * Math.exp(-t * 3), 0.9, 'low'), t => Math.min(1, t / 0.02) * Math.exp(-2 * t)), 0.55, 0.5);
  sparkles(b, 0.6, 1.8, 10, 0.1);
  return master(reverb(b, 1.2, 1.1), 0.88);
};
// 炎上: 低いブーム + パチパチ + 不協和のスティング
S.sfx_burst = () => {
  const b = buf(2.8);
  mix(b, thump(85, 30, 1.2, 1, 3.2), 0);
  mix(b, shape(svf(noise(1.2), t => 1500 * Math.exp(-t * 3) + 120, 0.8, 'low'), t => 0.8 * Math.exp(-2.8 * t)), 0);
  const crk = buf(1.6);
  for (let k = 0; k < 90; k++) { const t = Math.pow(rnd(), 1.8) * 1.5, at = Math.round(t * SR); if (at < crk.length) crk[at] = (rnd() < 0.5 ? -1 : 1) * (0.3 + rnd() * 0.7); }
  mix(b, svf(crk, () => 2800, 1.5, 'high'), 0.05, 0.9);
  const st = buf(1.6);
  [233.08, 246.94, 349.23].forEach(f => { mix(st, saw(f, 1.6, -8), 0, 0.3); mix(st, saw(f, 1.6, 8), 0, 0.3); });
  mix(b, shape(svf(st, t => 1400 * Math.exp(-t * 1.5) + 250, 1, 'low'), t => Math.min(1, t / 0.02) * Math.exp(-2.4 * t)), 0.02, 0.5);
  return master(reverb(b, 0.8, 1), 0.9);
};

fs.mkdirSync(OUT, { recursive: true });
for (const [name, gen] of Object.entries(S)) {
  const x = gen(), file = path.join(OUT, name + '.wav');
  fs.writeFileSync(file, wav(x));
  let pk = 0, sq = 0; for (const v of x) { pk = Math.max(pk, Math.abs(v)); sq += v * v; }
  console.log(`${name}.wav  ${(x.length / SR).toFixed(2)}s  peak ${(20 * Math.log10(pk)).toFixed(1)}dBFS  rms ${(20 * Math.log10(Math.sqrt(sq / x.length))).toFixed(1)}dB  ${(fs.statSync(file).size / 1024).toFixed(0)}KB`);
}
