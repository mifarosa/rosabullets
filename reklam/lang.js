// Loads a script of the ad in Turkish (as written) or English (every quoted text swapped, none may be missed)
const fs = require('fs'), path = require('path');
const EN = {
  'ŞEHRİN SESİNİ': 'THEY STOLE', 'ÇALDILAR': "THE CITY'S VOICE", 'ÇALDILAR.': "THE CITY'S VOICE.", 'Otto, ben Rosa.': "Otto, it's Rosa.", '"Hayır" dedim.': 'I said "no".', 'Beni sekiz parçaya böldüler.': "Now I'm in eight pieces.",
  'GERİ ALACAK': 'TAKES IT BACK', 'VUR': 'PUNCH', 'FIRLAT': 'THROW', 'PATLAT': 'BLAST', 'KES': 'SLASH', 'ZAMANI': 'SLOW', 'YAVAŞLAT': 'TIME DOWN', '8 BİNA': '8 BUILDINGS', 'HER BİRİNDE': 'A COMMANDER', 'BİR KOMUTAN': 'IN EACH ONE', 'METRO MODU': 'METRO MODE', 'TEK ELLE': 'ONE HAND',
  '8 BİNA. 1 TELSİZ.': '8 BUILDINGS. 1 RADIO.', 'SONU OLMAYAN KAVGA.': 'A FIGHT WITHOUT END.', 'ÇOK YAKINDA': 'COMING SOON',
  'Telsizini açık tut Otto.': 'Keep your radio on, Otto.', 'Geliyorlar.': "They're coming.", 'YUMRUK': 'FISTS NOT', 'YETMEZSE': 'ENOUGH?', 'SAKSIYI': 'THROW', 'KOMUTANI': 'BEAT THE', 'DEVİR': 'COMMANDER', 'METRODA': 'ONE HAND,', 'TEK ELLE OYNA': 'ON THE METRO',
  'Otto, ben Rosa. Bu şehrin sesiydim.': "Otto, it's Rosa. I was this city's voice.", '"Hayır" dedim, beni sekiz parçaya böldüler.': 'I said "no", so they cut me into eight pieces.',
  'İlk parçam bu kulenin Komutanında.': 'Its Commander has my first piece.', 'Al onu, arabasıyla çık.': 'Take it, leave in his car.', 'ZAMANI YAVAŞLAT': 'SLOW TIME DOWN', 'OTOPARK': 'GARAGE', 'FABRİKA': 'FACTORY', 'İNŞAAT': 'CONSTRUCTION', 'HASTANE': 'HOSPITAL', 'HER BİNADA BİR KOMUTAN': 'A COMMANDER IN EVERY BUILDING',
  'O ses silindi.': 'That voice was deleted.', 'Sen bir paraziti dinliyorsun.': 'You are listening to static.', 'Tek elle, dik ekranda.': 'One hand, upright screen.', 'Durağa kadar dayan.': 'Last until your stop.', 'Otto? Ne olursa olsun': 'Otto? Whatever happens,', 'telsizini açık tut.': 'keep your radio on.',
  'yumruk': 'punch', 'tekme': 'kick', 'kılıç değdi': 'sword hit', 'kılıç': 'sword', 'savurma': 'swing', 'fırlatma': 'throw', 'cam': 'glass', 'moloz': 'rubble', 'yere iniş': 'landing', 'inleme': 'grunt', 'tahta': 'wood', 'metal': 'metal', 'patlama': 'explosion', 'zaman yavaşladı': 'time slows', 'tren anonsu': 'train chime', 'tren': 'train', 'araba': 'car',
  'BU OYUNDA TEK BİR': 'THIS GAME HAS', 'SES DOSYASI YOK': 'NO AUDIO FILES', 'HER SESİ': 'CODE MAKES', 'KOD ÜRETİYOR': 'EVERY SOUND', 'MÜZİĞİ DE': 'THE MUSIC TOO', 'ZAMAN YAVAŞLAYINCA': 'WHEN TIME SLOWS,', 'MÜZİK DE YAVAŞLIYOR': 'SO DOES THE MUSIC', 'OYUN TEK DOSYA,': 'THE GAME IS ONE FILE,', "1 MB\\'TAN KÜÇÜK": 'UNDER 1 MB', 'TEK ELLE OYNANSIN DİYE': 'A SEPARATE MODE', 'AYRI BİR MOD': 'FOR ONE HAND', 'HER YAYINDAN ÖNCE': '57 AUTOMATED TESTS', '57 OTOMATİK TEST': 'BEFORE EVERY RELEASE',
  'OTTO GERİ ALACAK': 'OTTO TAKES IT BACK', 'VUR. FIRLAT.': 'PUNCH. THROW.', 'ZAMANI YAVAŞLAT.': 'SLOW TIME DOWN.', '8 BİNA,': '8 BUILDINGS,', '8 KOMUTAN': '8 COMMANDERS', 'METRODA TEK ELLE': 'ONE HAND, ANYWHERE', 'Sonsuz': 'Endless', 'dalga,': 'waves,', 'dik ekran,': 'upright,', 'tek': 'one', 'parmak.': 'thumb.', 'ÇOK': 'COMING', 'YAKINDA': 'SOON', '8 BİNA, 8 KOMUTAN': '8 BUILDINGS, 8 COMMANDERS',
  'gürültü + düşen ton': 'noise + falling tone', '4 ince ton + gürültü': '4 high tones + noise', '3 ton + 9 gürültü': '3 tones + 9 noises',
};
// Two-word captions whose word order turns round in English
const PAIRS = [["['SAKSIYI', 'FIRLAT']", "['THROW', 'A PLANT']"]];
exports.load = (file, lang) => {
  let s = fs.readFileSync(path.join(__dirname, file), 'utf8'); if (lang !== 'en') return s;
  for (const [a, b] of PAIRS) s = s.replace(a, () => b);
  s = s.replace(/'((?:\\'|[^'\n])*)'/g, (m, t) => t in EN ? JSON.stringify(EN[t]) : m);
  const left = s.split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n').match(/'[^'\n]*[çğıöşüÇĞİÖŞÜ][^'\n]*'/g); if (left) throw new Error(file + ' not translated: ' + left.join(' '));
  return s;
};
exports.locale = l => l === 'en' ? 'en-US' : 'tr-TR';
