// The cuts. Lengths are whole bars of the track that plays, so every cut lands on the beat
const ROOF = 0.12 * 16, OFFICE = 0.13 * 16, BOSS = 0.14 * 16, tall = s => ({ s }), Videos = {};
const endCard = (dur, o = {}) => ({ dur, music: o.music || 'roof', draw(k, t) {
  const { W, H } = k, v = H > W * 1.4, wide = W > H; k.backdrop('mountain', t + 3, 5, wide ? 1.2 : v ? 0.86 : 1); k.g.fillStyle = k.INK; k.g.fillRect(0, H * (wide ? 0.88 : v ? 0.73 : 0.8), W, H);
  const z = wide ? 20 : v ? 20 : 13; k.otto(wide ? W * 0.17 : W / 2 - z * 2, H * (wide ? 0.88 : v ? 0.73 : 0.8), z, t, t > 0.4 ? 1 : 0);
  if (wide) { k.logo(W * 0.62, H * 0.2, 15); k.block(o.lines || ['8 BİNA. 1 TELSİZ.', 'SONU OLMAYAN KAVGA.'], W * 0.62, H * 0.47, 104, W * 0.6); k.block([o.cta || 'ÇOK YAKINDA'], W * 0.62, H * 0.72, 150, W * 0.6, { color: k.GOLD, edge: '#7a4a00' }); }
  else { k.logo(W / 2, H * (v ? 0.15 : 0.08), 14); k.block(o.lines || ['8 BİNA. 1 TELSİZ.', 'SONU OLMAYAN KAVGA.'], W / 2, H * (v ? 0.275 : 0.24), 100, W * 0.86); k.block([o.cta || 'ÇOK YAKINDA'], W / 2, H * (v ? o.ctaY || 0.78 : 0.9), v ? 150 : 130, W * 0.86, { color: k.GOLD, edge: '#7a4a00' }); }
} });
const rosaCard = (dur, lines, o = {}) => ({ dur, music: o.music || 'menu', draw(k, t) { k.g.fillStyle = k.INK; k.g.fillRect(0, 0, k.W, k.H); const f = k.W > k.H ? 22 : 30, x = Math.round(k.W / 2 - 12 * f), y = Math.round(k.H * (k.W > k.H ? 0.08 : 0.22));
  const c = document.createElement('canvas'); c.width = c.height = 24; k.K.drawFace(c, 'rosa', t < lines.join('').length / 34 && Math.floor(t * 9) % 2 === 0); k.g.imageSmoothingEnabled = false; k.g.drawImage(c, x, y, 24 * f, 24 * f);
  // the voice breaks up: a few rows slide sideways
  for (let i = 0; i < 3; i++) { const r = Math.floor(Math.random() * 24), d = Math.round((Math.random() - 0.5) * 6) * f / 2; if (t < 0.35 || Math.random() < 0.12) k.g.drawImage(c, 0, r, 24, 1, x + d, y + r * f, 24 * f, f); }
  const n = Math.floor(t * 34); let left = n; const px = k.W > k.H ? 104 : 100; lines.forEach((l, i) => { const s = l.slice(0, Math.max(0, left)); left -= l.length; k.text(s, k.W / 2, k.H * (k.W > k.H ? 0.72 : 0.68) + i * px * 0.95, px, { flat: true }); });
  if (n < lines.join('').length && n % 3 === 0) k.K.G.audio.tone({ type: 'square', freq: 720, dur: 0.035, gain: 0.05, lowpass: 2400 }); } });
const metroTall = { scene: 'metro', draw(k, t) { k.thumb(k.W * 0.6, k.H * 0.7, 110, t); } };
const metroPhone = side => ({ scene: 'metro', phone: true, view: { w: 480, h: 960, s: 3 }, draw(k, t, img) { k.g.fillStyle = '#b3164f'; k.g.fillRect(0, 0, k.W, k.H); k.g.fillStyle = '#c9215c'; for (let i = -2; i < 24; i++) k.g.fillRect(i * 120 + Math.floor(t * 60) % 120, 0, 60, k.H); const h = k.H * 0.84, w = h / 2; k.phone(img, side * k.W - w / 2, k.H * 0.08, w, h, t); } });

Videos.reel = () => ({ w: 1080, h: 1920, fps: 30, shots: [
  { dur: ROOF, scene: 'sword', view: tall(8), music: 'roof', cap: { t: ['ŞEHRİN SESİNİ', 'ÇALDILAR'] } },
  rosaCard(3.52, ['Otto, ben Rosa.', '"Hayır" dedim.', 'Beni sekiz parçaya böldüler.']),
  { dur: ROOF, scene: 'arrive', view: tall(6), over: { pre: 2.1, h: 2440 }, music: 'roof', cap: { t: ['OTTO', 'GERİ ALACAK'] } },
  { dur: ROOF, scene: 'brawl', view: tall(8), cap: { t: 'VUR' } },
  { dur: ROOF, scene: 'toss', view: tall(8), cap: { t: 'FIRLAT' } },
  { dur: ROOF, scene: 'bomb', view: tall(6), over: { pre: 0 }, cap: { t: 'PATLAT' } },
  { dur: 2.5, scene: 'slow', view: tall(8), cap: { t: ['ZAMANI', 'YAVAŞLAT'], at: 0.3 } },
  { dur: ROOF / 2, scene: 'shotgun', view: tall(6), music: 'roof', cap: { t: '8 BİNA' } }, { dur: ROOF / 2, scene: 'factory', view: tall(6), soft: 1, cap: { t: '8 BİNA', at: -1 } }, { dur: ROOF / 2, scene: 'site', view: tall(6), soft: 1, cap: { t: '8 BİNA', at: -1 } }, { dur: ROOF / 2, scene: 'hospital', view: tall(6), soft: 1, cap: { t: '8 BİNA', at: -1 } },
  { dur: BOSS, scene: 'boss', view: tall(8), over: { h: 2440 }, music: 'boss', cap: { t: ['HER BİRİNDE', 'BİR KOMUTAN'] } },
  { dur: ROOF, ...metroTall, view: tall(6), music: 'roof', cap: { t: ['METRO MODU', 'TEK ELLE'], colors: ['#fff4f8', '#7dffb0'] } },
  endCard(ROOF * 2),
] });
Videos.story = () => ({ w: 1080, h: 1920, fps: 30, shots: [
  rosaCard(2.6, ['Telsizini açık tut Otto.', 'Geliyorlar.']),
  { dur: ROOF, scene: 'brawl', view: tall(8), music: 'roof', cap: { t: ['YUMRUK', 'YETMEZSE'], y: 0.24 } },
  { dur: ROOF, scene: 'toss', view: tall(8), cap: { t: ['SAKSIYI', 'FIRLAT'], y: 0.24 } },
  { dur: ROOF, scene: 'boss', view: tall(8), over: { h: 2440 }, cap: { t: ['KOMUTANI', 'DEVİR'], y: 0.24 } },
  { dur: ROOF, ...metroTall, view: tall(6), cap: { t: ['METRODA', 'TEK ELLE OYNA'], y: 0.24 } },
  endCard(ROOF * 2, { ctaY: 0.77 }),
] });
Videos.youtube = () => ({ w: 1920, h: 1080, fps: 60, shots: [
  { dur: ROOF, scene: 'sword', view: tall(8), music: 'roof' },
  rosaCard(4.4, ['Otto, ben Rosa. Bu şehrin sesiydim.', '"Hayır" dedim, beni sekiz parçaya böldüler.']),
  { dur: OFFICE * 2, scene: 'arrive', view: tall(6), over: { pre: 0.4 }, music: 'office', radio: { lines: ['İlk parçam bu kulenin Komutanında.', 'Al onu, arabasıyla çık.'], at: 0.3 } },
  { dur: OFFICE, scene: 'brawl', view: tall(8), cap: { t: 'VUR' } },
  { dur: OFFICE, scene: 'toss', view: tall(8), cap: { t: 'FIRLAT' } },
  { dur: OFFICE, scene: 'bomb', view: tall(6), over: { pre: 0 }, cap: { t: 'PATLAT' } },
  { dur: OFFICE, scene: 'sword', view: tall(8), cap: { t: 'KES' } },
  { dur: 2.8, scene: 'slow', view: tall(8), cap: { t: 'ZAMANI YAVAŞLAT', at: 0.3 } },
  { dur: ROOF, scene: 'shotgun', view: tall(6), music: 'roof', cap: { t: 'OTOPARK' } }, { dur: ROOF, scene: 'factory', view: tall(6), cap: { t: 'FABRİKA' } }, { dur: ROOF, scene: 'site', view: tall(6), cap: { t: 'İNŞAAT' } }, { dur: ROOF, scene: 'hospital', view: tall(6), cap: { t: 'HASTANE' } },
  { dur: BOSS * 3, scene: 'boss', view: tall(8), music: 'boss', cap: { t: 'HER BİNADA BİR KOMUTAN', at: BOSS * 1.6 }, radio: { who: 'commander', lines: ['O ses silindi.', 'Sen bir paraziti dinliyorsun.'], at: 0.2, to: BOSS * 1.55 } },
  { dur: ROOF * 3, ...metroPhone(0.27), music: 'roof', cap: [{ t: ['METRO MODU'], x: 0.68, y: 0.34, max: 0.5, px: 190 }, { t: ['Tek elle, dik ekranda.', 'Durağa kadar dayan.'], x: 0.68, y: 0.6, max: 0.5, px: 100, at: ROOF }] },
  rosaCard(3.3, ['Otto? Ne olursa olsun', 'telsizini açık tut.']),
  endCard(ROOF * 3),
] });
// LinkedIn: how it is made. The sound recipes are printed as the game really plays them
const NOTE = { hitFist: 'yumruk', hitKick: 'tekme', hitSlice: 'kılıç değdi', slice: 'kılıç', swish: 'savurma', throwIt: 'fırlatma', glass: 'cam', rocks: 'moloz', land: 'yere iniş', grunt: 'inleme', hitWood: 'tahta', hitMetal: 'metal', explosion: 'patlama', bulletTime: 'zaman yavaşladı', trainWarn: 'tren anonsu', trainPass: 'tren', carPass: 'araba' };
const soundLog = (k, t) => { k.g.fillStyle = k.INK; k.g.fillRect(0, k.H * 0.72, k.W, k.H); k.g.fillStyle = k.GREEN; k.g.fillRect(0, k.H * 0.72, k.W, 6); const L = k.heard.slice(-5).filter(h => AD_T - h.t < 2.2); L.forEach((h, i) => { const y = k.H * 0.94 - (L.length - 1 - i) * 62; k.g.globalAlpha = Math.max(0.25, 1 - (AD_T - h.t) / 2.4); k.text(`${h.n}()`, 60, y, 60, { align: 'left', color: k.GREEN, edge: '#0b3d22' }); k.text(NOTE[h.n] || '', k.W - 60, y, 60, { align: 'right' }); k.g.globalAlpha = 1; }); };
Videos.linkedin = () => ({ w: 1080, h: 1350, fps: 30, shots: [
  { dur: OFFICE * 1.5, scene: 'brawl', view: tall(6), music: 'none', draw: soundLog, cap: { t: ['BU OYUNDA TEK BİR', 'SES DOSYASI YOK'], y: 0.14 } },
  { dur: OFFICE * 1.5, scene: 'sword', view: tall(6), draw: soundLog, cap: { t: ['HER SESİ', 'KOD ÜRETİYOR'], y: 0.14 } },
  { dur: OFFICE * 2, scene: 'bomb', view: tall(6), over: { pre: 0 }, music: 'office', draw: soundLog, cap: { t: ['MÜZİĞİ DE'], y: 0.12 } },
  { dur: 2.8, scene: 'slow', view: tall(6), draw: soundLog, cap: { t: ['ZAMAN YAVAŞLAYINCA', 'MÜZİK DE YAVAŞLIYOR'], y: 0.14, at: 0.3 } },
  { dur: OFFICE * 2, scene: 'site', view: tall(5), music: 'office', cap: { t: ['OYUN TEK DOSYA,', '1 MB\'TAN KÜÇÜK'], y: 0.14 } },
  { dur: OFFICE * 2, ...metroPhone(0.5), cap: { t: ['TEK ELLE OYNANSIN DİYE', 'AYRI BİR MOD'], y: 0.93, px: 110 } , view: { w: 480, h: 960, s: 3 }, draw(k, t, img) { k.g.fillStyle = '#b3164f'; k.g.fillRect(0, 0, k.W, k.H); k.g.fillStyle = '#c9215c'; for (let i = -2; i < 12; i++) k.g.fillRect(i * 120 + Math.floor(t * 60) % 120, 0, 60, k.H); const h = k.H * 0.76, w = h / 2; k.phone(img, k.W / 2 - w / 2, k.H * 0.05, w, h, t); } },
  { dur: BOSS * 2, scene: 'boss', view: tall(6), over: { h: 1650 }, music: 'boss', cap: { t: ['HER YAYINDAN ÖNCE', '57 OTOMATİK TEST'], y: 0.14 } },
  endCard(ROOF * 2.5),
] });
if (typeof window !== 'undefined') window.Videos = Videos;
