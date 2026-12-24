// Still pictures: run a scene to `at`, then draw over it
const Stills = {
  // Instagram carousel 1080x1350
  post1: { w: 1080, h: 1350, draw(k) { const { W, H } = k; k.backdrop('mountain', 9, 5, 1.05); k.g.fillStyle = k.INK; k.g.fillRect(0, H * 0.86, W, H); k.otto(W / 2 - 40, H * 0.86, 19, 0.62); k.logo(W / 2, H * 0.06, 14); k.block(['ŞEHRİN SESİNİ', 'ÇALDILAR.'], W / 2, H * 0.265, 165, W * 0.86); k.block(['OTTO GERİ ALACAK'], W / 2, H * 0.93, 130, W * 0.86, { color: k.GOLD, edge: '#7a4a00' }); } },
  post2: { w: 1080, h: 1350, scene: 'slow', s: 8, at: 1.34, draw(k) { k.block(['VUR. FIRLAT.', 'ZAMANI YAVAŞLAT.'], k.W / 2, k.H * 0.15, 170, k.W * 0.88); } },
  post3: { w: 1080, h: 1350, scene: 'boss', s: 9, vh: 1500, at: 1.5, draw(k) { k.block(['8 BİNA,', '8 KOMUTAN'], k.W / 2, k.H * 0.16, 200, k.W * 0.86); } },
  post4: { w: 1080, h: 1350, scene: 'metro', phone: [520, 1040, 3.25], at: 0.7, draw(k, img) { k.g.fillStyle = '#b3164f'; k.g.fillRect(0, 0, k.W, k.H); k.g.fillStyle = '#c9215c'; for (let i = 0; i < 10; i++) k.g.fillRect(i * 120, 0, 60, k.H); k.phone(img, 500, 260, 480, 960, 0); k.block(['METRODA TEK ELLE'], k.W / 2, k.H * 0.09, 170, k.W * 0.88); k.block(['Sonsuz', 'dalga,', 'dik ekran,', 'tek', 'parmak.'], 230, k.H * 0.45, 110, 380); k.block(['ÇOK', 'YAKINDA'], 230, k.H * 0.82, 130, 380, { color: k.GOLD, edge: '#7a4a00' }); } },
  thumbnail: { w: 1280, h: 720, scene: 'boss', s: 8, vh: 800, at: 1.5, draw(k) { k.block(['8 BİNA, 8 KOMUTAN'], k.W * 0.5, k.H * 0.14, 190, k.W * 0.9); k.logo(k.W / 2, k.H * 0.86, 11); } },
  linkedin_post: { w: 1080, h: 1350, scene: 'sword', s: 8, at: 0.84, draw(k) { const { W, H } = k; k.block(['BU OYUNDA TEK BİR', 'SES DOSYASI YOK'], W / 2, H * 0.13, 170, W * 0.88); k.g.fillStyle = k.INK; k.g.fillRect(0, H * 0.68, W, H); k.g.fillStyle = k.GREEN; k.g.fillRect(0, H * 0.68, W, 6);
    [['hitFist()', 'gürültü + düşen ton'], ['glass()', '4 ince ton + gürültü'], ['trainPass()', '3 ton + 9 gürültü']].forEach(([a, b], i) => { const y = H * 0.745 + i * 84; k.text(a, 60, y, 78, { align: 'left', color: k.GREEN, edge: '#0b3d22' }); k.text(b, W - 60, y, 66, { align: 'right' }); }); k.logo(W / 2, H * 0.92, 8); } },
};
if (typeof window !== 'undefined') window.Stills = Stills;
