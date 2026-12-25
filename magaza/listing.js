// Everything the App Store page says. push.js sends it to App Store Connect
module.exports = {
  bundleId: 'com.mifarosa.rosabullets', version: '1.0.0', copyright: '2026 mifarosa',
  categories: { primaryCategory: 'GAMES', primarySubcategoryOne: 'GAMES_ACTION', primarySubcategoryTwo: 'GAMES_CASUAL' },
  privacy: 'https://mifarosa.com/rosabullets/privacy.html', support: 'https://mifarosa.com',
  // Pixel people hit and shoot each other all the time; no blood, no chat, no purchases, ads by AdMob
  age: {
    violenceCartoonOrFantasy: 'FREQUENT_OR_INTENSE', gunsOrOtherWeapons: 'FREQUENT_OR_INTENSE', advertising: true,
    violenceRealistic: 'NONE', violenceRealisticProlongedGraphicOrSadistic: 'NONE', horrorOrFearThemes: 'NONE', matureOrSuggestiveThemes: 'NONE',
    profanityOrCrudeHumor: 'NONE', sexualContentOrNudity: 'NONE', sexualContentGraphicAndNudity: 'NONE', alcoholTobaccoOrDrugUseOrReferences: 'NONE',
    medicalOrTreatmentInformation: 'NONE', gamblingSimulated: 'NONE', contests: 'NONE', gambling: false, lootBox: false, unrestrictedWebAccess: false,
    userGeneratedContent: false, messagingAndChat: false, socialMedia: false, socialMediaAgeRestricted: false, parentalControls: false, ageAssurance: false, healthOrWellnessTopics: false,
  },
  locales: {
    'en-US': {
      shots: 'en', subtitle: 'Pixel brawler, tower by tower',
      keywords: 'beat em up,fight,retro,arcade,action,punch,boss,combo,one hand,offline,endless,rogue,metro,katana',
      promotionalText: 'Eight buildings, eight Commanders, one voice on the radio. Earn every spare life.',
      description: `Rosa was the voice of the city. She said "no" once, so they cut her into eight pieces and gave one to each Commander. You are Otto. She is on your radio. Take the pieces back.

PUNCH, THROW, SLASH
Fight with your fists, a katana, a hammer, or the plant pot next to you. Pick up a desk. Pick up an Agent. Bullets are few, so make them count.

READ THE FIGHT
Every attack is shown before it lands. Step back, hit first, or slow time down and walk through the crowd. The Commander fights in three phases, and he sends his men in after you.

EIGHT BUILDINGS, NO CUTS
A tower, a plaza, a data center, a building site, a metro station, a garage, a factory and a hospital. Trains, presses, lasers, lifts and walls that break. Drive from one to the next in the Commander's own car.

METRO MODE
Phone upright, one thumb, endless waves. Made for the ride to the next stop.

FAIR AND HARD
You start with no spare life. Play a building well and you earn one, three at most. Close the game any time and carry on from the same moment.

- Plays offline
- Upright or sideways
- No ads during a fight: a short one may appear between runs, the rest are your choice
- No account, no in-app purchases
- English and Turkish`,
    },
    tr: {
      shots: 'tr', subtitle: 'Bina bina piksel dövüş oyunu',
      keywords: 'dövüş,aksiyon,retro,arcade,yumruk,kavga,kombo,tek el,internetsiz,sonsuz,metro,katana,patron,macera',
      promotionalText: 'Sekiz bina, sekiz Komutan, telsizde tek bir ses. Her yedek canı hak ederek kazan.',
      description: `Rosa bu şehrin sesiydi. Bir kez "hayır" dedi, onu sekiz parçaya bölüp her parçayı bir Komutana verdiler. Sen Otto'sun. Rosa telsizinde. Parçaları geri al.

VUR, FIRLAT, KES
Yumruğunla, katanayla, balyozla ya da yanındaki saksıyla dövüş. Masayı kaldır. Ajanı kaldır. Mermi az, boşa harcama.

DÖVÜŞÜ OKU
Her saldırı gelmeden önce belli olur. Geri çekil, önce sen vur ya da zamanı yavaşlatıp kalabalığın içinden geç. Komutan üç evrede dövüşür ve adamlarını üstüne yollar.

SEKİZ BİNA, KESİNTİSİZ
Kule, plaza, veri merkezi, şantiye, metro istasyonu, otopark, fabrika ve hastane. Trenler, presler, lazerler, asansörler ve kırılan duvarlar. Bir binadan ötekine Komutanın arabasıyla geç.

METRO MODU
Telefon dik, tek parmak, sonsuz dalga. Bir sonraki durağa kadar.

ZOR AMA ADİL
Yedek cansız başlarsın. Binayı iyi oynarsan bir can kazanırsın, en fazla üç. Oyunu istediğin an kapat, tam kaldığın andan devam et.

- İnternetsiz oynanır
- Dik ya da yatay
- Dövüşte reklam çıkmaz: koşular arasında kısa bir reklam gelebilir, gerisi senin seçimin
- Hesap yok, uygulama içi satın alma yok
- Türkçe ve İngilizce`,
    },
  },
};
