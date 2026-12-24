// Everything drawn over the game picture, and the frame loop
window.Ad = (() => {
  const ROSA = '#ff4f8b', CRIMSON = '#d3123f', INK = '#0a0b10', PAPER = '#fff4f8', GREEN = '#7dffb0', GOLD = '#ffd34d';
  let W, H, FPS, cv, g, V, k, shot = -1, starts, waves = null;
  const K = AdKit, up = Math.round;
  // Chunky title: hard drop edge like the game's logo
  function text(str, x, y, px, o = {}) {
    g.font = `${o.font || `${px}px Jersey`}`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'miter'; g.miterLimit = 2;
    const e = Math.max(2, up(px * 0.05));
    if (!o.flat) { g.strokeStyle = INK; g.lineWidth = e * 3; g.strokeText(str, x + e * .5, y + e * .5); g.fillStyle = o.edge || CRIMSON; g.fillText(str, x + e, y + e); }
    g.fillStyle = o.color || PAPER; g.fillText(str, x, y);
  }
  // Largest size at which all lines fit the width
  function fit(lines, px, max) { g.font = `${px}px Jersey`; const w = Math.max(...lines.map(l => g.measureText(l).width)); return w > max ? Math.floor(px * max / w) : px; }
  function block(lines, x, y, px, max, o = {}) { px = fit(lines, px, max); lines.forEach((l, i) => text(l, x, y + (i - (lines.length - 1) / 2) * px * 0.86, px, { ...o, color: o.colors ? o.colors[i] : o.color })); return px; }
  // Captions land in three hard steps, then stay still
  function caption(c, t) {
    if (t < (c.at || 0) || (c.to && t >= c.to)) return; const n = up((t - (c.at || 0)) * 30), z = [1.16, 1.07, 1][Math.min(2, n >> 1)];
    const x = c.x ? c.x * W : W / 2, y = (c.y || (H > W ? 0.2 : 0.14)) * H; g.save(); g.translate(x, y); g.scale(z, z); block([].concat(c.t), 0, 0, c.px || (H > W ? 190 : 150), (c.max || 0.86) * W, c); g.restore();
  }
  const face = document.createElement('canvas'); face.width = face.height = 24;
  // Rosa and the Commander on the radio, typed out letter by letter
  function radio(r, t) {
    t -= r.at || 0; if (t < 0 || (r.to && t >= r.to - (r.at || 0))) return;
    const who = r.who || 'rosa', col = who === 'rosa' ? ROSA : '#ffffff', full = r.lines.join(''), n = Math.floor(t * 34), px = r.px || (H > W ? 72 : 78), f = up((H > W ? 9 : 8) * (r.k || 1));
    const wBox = r.w ? r.w * W : Math.min(W * 0.88, 1240), hBox = Math.max(24 * f + 40, r.lines.length * px * 0.98 + 60), x = up((W - wBox) / 2), y = up((r.y || (H > W ? 0.68 : 0.875)) * H - hBox / 2);
    g.fillStyle = 'rgba(10,11,16,0.94)'; g.fillRect(x, y, wBox, hBox); g.fillStyle = col; for (const q of [[x, y, wBox, 6], [x, y + hBox - 6, wBox, 6], [x, y, 6, hBox], [x + wBox - 6, y, 6, hBox]]) g.fillRect(...q);
    K.drawFace(face, who, n < full.length && (n >> 2) % 2 === 0); g.imageSmoothingEnabled = false; g.drawImage(face, x + 20, up(y + (hBox - 24 * f) / 2), 24 * f, 24 * f);
    let left = n; r.lines.forEach((l, i) => { const s = l.slice(0, Math.max(0, left)); left -= l.length; g.font = `${px}px Jersey`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = PAPER; g.fillText(s, x + 24 * f + 48, y + hBox / 2 + (i - (r.lines.length - 1) / 2) * px * 0.96); });
    if (n < full.length && n % 3 === 0 && n !== r.last) { r.last = n; K.G.audio.tone({ type: 'square', freq: who === 'rosa' ? 720 : 210, dur: 0.035, gain: 0.05, lowpass: 2400 }); }
  }
  function logo(cx, y, bl) { const r = Math.random; Math.random = () => 0.5; K.G.renderer.drawLogo(g, cx, y, bl); Math.random = r; }
  // The big Otto of the title screen, waving
  function otto(x, y, z, t, wave = 1) {
    const pose = { lean: -0.05 * wave, legB: -0.08, legF: 0.1, armB: 0.2, armF: -0.1 + wave * (2.25 + Math.sin(t * 13) * 0.32), bob: Math.sin(t * 2) * 0.2, hem: 0.6 + Math.sin(t * 3) * 0.3, lying: 0, rot: 0, item: null, overhead: null, slash: null };
    g.save(); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x - 12 * z, y - z, 24 * z, 2 * z); g.translate(x, y); g.scale(z, z); K.G.renderer.drawFigure(g, pose, K.outfitPalette(K.outfitById(K.WALLET.outfit), t), true); g.restore();
  }
  // A picked scenery filling the frame
  function backdrop(id, t, s, foot = 0.86) { Stage.api.sky(id); Stage.api.view(up(W / s), up(H / s), s); const R = K.G.renderer; R.time = t; R.ctx.imageSmoothingEnabled = false; R.drawBackdrop(R.ctx, t * 12 * s, H * foot); g.drawImage(R.ctx.canvas, 0, 0, W, H); }
  function dim(a) { g.fillStyle = `rgba(10,11,16,${a})`; g.fillRect(0, 0, W, H); }
  // The phone held upright, with the thumb on the glass
  function phone(img, x, y, w, h, t) {
    const b = up(w * 0.045); g.fillStyle = '#20232c'; g.fillRect(x - b, y - b * 2, w + b * 2, h + b * 4); g.fillStyle = '#3a3f4c'; g.fillRect(x - b, y - b * 2, w + b * 2, 6); g.fillStyle = '#0a0b10'; g.fillRect(x - 6, y - 6, w + 12, h + 12);
    g.imageSmoothingEnabled = false; g.drawImage(img, x, y, w, h); thumb(x + w * 0.62, y + h * 0.82, w * 0.12, t);
  }
  function thumb(x, y, r, t) { const p = K.G.player, dx = Math.max(-1, Math.min(1, p.xs / 2)) * r * 0.7; g.lineWidth = Math.max(4, r * 0.1); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.arc(x, y, r * 1.5, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,79,139,0.95)'; g.beginPath(); g.arc(x + dx, y, r * 0.72, 0, 7); g.fill(); }
  const kit = { get g() { return g; }, get W() { return W; }, get H() { return H; }, text, block, logo, otto, backdrop, dim, phone, thumb, radio, caption, ROSA, CRIMSON, INK, PAPER, GREEN, GOLD, K };
  // Names of the sound recipes as the game plays them (used by the making-of video)
  const heard = []; for (const n of ['hitFist', 'hitKick', 'hitSlice', 'slice', 'swish', 'throwIt', 'glass', 'rocks', 'land', 'grunt', 'hitWood', 'hitMetal', 'explosion', 'shot', 'bulletTime', 'trainWarn', 'trainPass', 'carPass']) { const a = K.G.audio, f = a[n]; if (f) a[n] = function (...x) { if (this.sfxOn && (!heard.length || heard[heard.length - 1].n !== n || AD_T - heard[heard.length - 1].t > 0.15)) heard.push({ n, t: AD_T }); return f.apply(this, x); }; }
  kit.heard = heard;
  function init(video) {
    V = video; W = V.w; H = V.h; FPS = V.fps; cv = document.createElement('canvas'); cv.width = W; cv.height = H; g = cv.getContext('2d', { alpha: false }); Stage.size(W, H);
    let t = 0; starts = V.shots.map(s => { const a = t; t += s.dur; return a; }); V.len = t; window.AD_LEN = t + 0.3; window.AD_T = 100; window.AD_T0 = 100;
    const a = K.G.audio; a.sfxOn = a.musicOn = true; a.ctx = null; a.init(); a.musicOff = false; return Math.round(t * FPS);
  }
  function frame(i) {
    const t = i / FPS, dt = 1 / FPS; AD_T = AD_T0 + t; const s = starts.findLastIndex(a => a <= t + 1e-6), sh = V.shots[s], lt = t - starts[s];
    if (s !== shot) { shot = s; if (sh.music) Stage.playMusic(sh.music === 'none' ? null : sh.music); if (sh.scene) Stage.open({ ...Scenes[sh.scene], ...(sh.view || {}), ...(sh.over || {}) }); else K.G.bt.active = K.G.audio.slow = false; if (sh.start) sh.start(kit); }
    g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; let img = null;
    if (sh.scene) { img = Stage.frame(dt * (sh.rate || 1)); if (!sh.phone) { g.filter = 'brightness(1.22) saturate(1.08)'; g.drawImage(img, 0, 0); g.filter = 'none'; } }   // drawn 1:1, a taller view loses its foot
    Stage.pumpMusic(dt);
    if (sh.draw) sh.draw(kit, lt, img, sh.dur);
    for (const c of [].concat(sh.cap || [])) caption(c, lt);
    for (const r of [].concat(sh.radio || [])) radio(r, lt);
    if (V.over) V.over(kit, t, V.len);
    if (s && !sh.soft && lt < 0.05) { g.fillStyle = 'rgba(255,220,235,0.55)'; g.fillRect(0, 0, W, H); }
    return cv;
  }
  async function audio() {
    const c = K.G.audio.ctx, m = K.G.audio.master; m.gain.setValueAtTime(m.gain.value, V.len - 0.9); m.gain.linearRampToValueAtTime(0.0001, V.len);
    const b = await c.startRendering(), n = Math.floor(V.len * 48000), L = b.getChannelData(0), R = b.getChannelData(1), o = new Int16Array(n * 2); let peak = 0;
    for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
    const k = 32767 * 0.9 / Math.max(peak, 0.9); for (let i = 0; i < n; i++) { o[i * 2] = L[i] * k; o[i * 2 + 1] = R[i] * k; }   // never clipped
    window.AD_PCM = new Uint8Array(o.buffer); return [AD_PCM.length, peak];
  }
  const b64 = (a, z) => { let s = ''; const u = AD_PCM.subarray(a, z); for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
  return { init, frame, audio, b64, jpg: q => cv.toDataURL('image/jpeg', q).split(',')[1], png: () => cv.toDataURL('image/png').split(',')[1], kit };
})();
