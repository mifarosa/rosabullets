// In-page stage: sets up real game situations, plays them with a simple bot and draws them into the ad frame
window.Stage = (() => {
  const { G, MUSIC, WALLET, SKIES } = AdKit, A = G.audio, R = G.renderer;
  let keys = new Set(), cur = null, fps = 30, out, g, W0, H0, music = null, nextStep = 0, step = 0;
  const now = () => AD_T - (window.AD_T0 || 0);
  G.input.isDown = k => keys.has(k);
  // Nothing of the menus, tips or saves belongs in the picture
  for (const f of ['setBanner', 'tellOnce', 'tellArrival', 'radioSay', 'updateTips', 'autosave', 'updateRadio', 'openPatch', 'gameOver', 'updateCampaignTips']) if (G[f]) G[f] = () => {};
  // The ad is graded by the scene itself, not by the phone's scanlines and dark corners
  const blank = document.createElement('canvas'); blank.width = blank.height = 1;
  const size0 = R.resize.bind(R); R.resize = () => { size0(); R.vignette = blank; R.scan = blank; };
  R.drawScans = () => {}; AdKit.SETTINGS.lang = window.AD_LANG || 'tr';
  R.drawHUD = () => {}; R.drawRunMods = () => {}; R.drawHints = () => {}; R.drawOffscreen = () => {};
  A.switchNow = A.setTrack = A.startMusic = () => {};
  const view = (w, h, s) => { window.AD_V = { w, h, s }; G.relayout(); };
  const foes = () => G.actors.filter(a => (a.kind === 'agent' || a.kind === 'drone') && a.hp > 0 && !a.removed);
  const clear = () => { G.flushAdds(); for (const a of G.actors) if (a !== G.player && (a.kind === 'agent' || a.kind === 'drone' || a.kind === 'bullet')) { a.hp = 0; a.removed = true; } G.boss = null; };
  const quiet = () => { if (G.camp) { G.camp.queue.length = 0; G.camp.delay = 1e9; G.camp.wave = Math.max(0, G.camp.wave); G.camp.cleared = false; } G.patchDelay = 0; G.missionPending = false; };
  const wear = o => { WALLET.outfit = o || 'classic'; };
  const sky = id => { WALLET.sky = id || 'night'; if (!WALLET.skies) WALLET.skies = {}; };
  // Building `map`, Otto at x (0..1 of the inside) on storey row y (0 = street)
  function enter(o) {
    AD_SEED(o.seed || 7); wear(o.outfit); sky(o.sky);
    const i = Math.max(0, AdKit.MAPS.findIndex(m => m.id === (o.map || 'tower')));
    G.start(i, !!o.metro); if (G.briefGo && !o.metro) { G.briefGo(); G.updateCar(0); } G.showScreen(null); G.car = o.car ? G.car : null;
    clear(); quiet(); G.level = o.level || 2; G.levelDelay = 40; G.flash = 0; G.fade = 0;
    const p = G.player, K = G.K; p.inCar = false; p.shield = 0; p.hp = 100; G.combo = 0; G.bt.active = false; G.focus = 0;
    p.xp = p.last_xp = p.rx = K.IN_L + (K.IN_R - K.IN_L) * (o.x === undefined ? 0.5 : o.x);
    p.yp = p.last_yp = p.ry = o.floor === undefined ? K.STREET_Y : K.FLOOR_Y[o.floor]; p.xs = p.ys = 0; p.face = o.face || 1;
    p.setWeapon(o.weapon || 'none'); if (p.weapon) p.weapon.ammo = 60; p.bombs = 5;
    return p;
  }
  function foe(kind, dx, o = {}) {
    const p = G.player, a = G.spawnChar('agent', p.xp + dx, o.y || p.yp, dx > 0 ? -1 : 1);
    a.hp = a.maxHp = o.hp || 9; a.materialize = 0; if (o.weapon) a.pendingWeapon = o.weapon; G.applyVariant(a, kind); if (o.hp) a.hp = a.maxHp = o.hp; return a;
  }
  const press = k => { G.input.pressed.add(k); keys.add(k); };
  // Walk to the nearest enemy and hit it; keep = do not leave this strip of floor
  function fight(o = {}) {
    const p = G.player, live = foes(); keys.delete('KeyA'); keys.delete('ArrowLeft'); keys.delete('ArrowRight');
    if (o.arm && p.weapon.type !== o.arm) { p.setWeapon(o.arm); p.weapon.ammo = 60; }
    const same = live.filter(e => Math.abs(e.yp - p.yp) < 34); if (!same.length) return false;
    const n = same.sort((a, b) => Math.abs(a.xp - p.xp) - Math.abs(b.xp - p.xp))[0], dx = n.xp - p.xp, d = Math.abs(dx), to = dx > 0 ? 'ArrowRight' : 'ArrowLeft';
    if (d > (o.reach || 28)) keys.add(to); else if ((dx > 0 ? 1 : -1) !== p.face) keys.add(to); else keys.add('KeyA');
    return true;
  }
  // One frame of game time at `rate` speed
  function advance(dt, sc, t) {
    if (sc.act) sc.act(t, G, api);
    G.state = 'playing'; G.ended = false; G.lives = 3; G.player.hp = Math.max(G.player.hp, 60); G.screen = null;
    quietKeep(sc);
    G.update(dt); keys.delete('KeyF'); keys.delete('Space'); keys.delete('ArrowUp'); keys.delete('KeyS');
  }
  const quietKeep = sc => { if (!sc.live && G.camp) { G.camp.queue.length = 0; G.camp.delay = 1e9; } G.patchDelay = 0; };
  function open(sc) {
    keys.clear(); cur = sc; const s = sc.s || 5;
    view(Math.round((sc.w || W0) / s), Math.round((sc.h || H0) / s), s);
    const sfx = A.sfxOn; A.sfxOn = false; sc.setup(G, api); sc.t = 0;
    const pre = sc.pre || 0; for (let i = 0; i < pre * 30; i++) advance(1 / 30, sc, -pre + i / 30);
    G.relayout(); R.render(G, 0); A.sfxOn = sfx; sc.t = 0;
  }
  function playMusic(track) { music = track; step = 0; nextStep = now(); }
  function pumpMusic(dt) {
    if (!A.ctx || !music) return; const tr = MUSIC[music], end = now() + dt;
    while (nextStep < end) { const d = tr.step * (A.slow ? 1.9 : 1); A.inMusic = true; A.playStep(tr, step, Math.max(0, nextStep - now()), d); A.inMusic = false; nextStep += d; step++; }
  }
  const api = { G, foe, foes, clear, fight, press, keys, enter, view, wear, sky, now };
  return { api, open, advance, playMusic, pumpMusic, bar: t => MUSIC[t].step * 16,
    get cur() { return cur; }, size(w, h) { W0 = w; H0 = h; }, frame(dt) { const sc = cur; advance(dt, sc, sc.t); sc.t += dt; R.render(G, dt); return G.renderer.ctx.canvas; } };
})();
