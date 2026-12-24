# RosaBullets: tasarım araştırması ve öneriler

Soru: Oyun tasarımı kaynaklarından RosaBullets'a ne alabiliriz, RAM'i şişirmeden?

**Nasıl okundu:** 100 kaynağın listesi en alttadır. Bunların içeriği **arama özetlerinden** tarandı; tek tek baştan sona okunmadı. Ayrıca 12 sayfa açılmak istendi, yalnızca Apple'ın oyun tanıtımı (onboarding) sayfası açılabildi, diğerleri bu çalışma ortamının ağ iznine takıldı. Kaynakların çoğu geliştirici yazısıdır: yön gösterir, kanıt sayılmaz. Oyunla ilgili tespitler kaynak koda bakılarak yazıldı.

## Kısa cevap

Oyunun içeriği bol, eksik olan **okunabilirlik ve doruk anları**. Yeni düşman ya da silah eklemekten önce şu üçü yapılmalı:

1. **Saldırı uyarısı ve saldırı sırası (yapıldı):** oyuncu darbeyi önceden görsün, aynı anda en çok 2 Ajan vursun.
2. **Komutan'a evreler (yapıldı):** sıradan bir Ajan gibi düşünüyordu, yalnızca canı fazlaydı.
3. **Metro dalgalarına tempo (yapıldı):** düz çıkıyordu, nefes ve doruk yoktu.

Üçü de yalnızca kural değişikliğidir. Yeni resim, ses dosyası ya da kalıcı bellek istemez.

## Öneriler, öncelik sırasıyla

| # | Ne yapılır | Oyunda bugün | Neden | RAM | İş |
|---|---|---|---|---|---|
| 1 | **Yapıldı.** Ajan vurmadan önce kısa süre parlar ve silahını geri çeker. Aynı anda en çok 2 Ajan saldırır, diğerleri çevreler | Menzile giren her Ajan rastgele vurur; sınır yok. Yalnızca keskin nişancının uyarısı var | Kaynaklar adaleti uyarıya, ani hasar patlamasını sınırsız saldırıya bağlıyor | Yok | Orta |
| 2 | **Yapıldı.** Komutan üç evreli: kılıç, hücum, destek çağırma. Her evre önceki hareketi geliştirir | Komutan diğer Ajanlarla aynı yapay zekayı kullanıyordu | Can artırmak dövüşü yalnızca uzatır, yeni hareket zorlaştırır | Yok | Orta |
| 3 | **Yapıldı.** Metro'da 5'li tempo: ısınma, karışık, kalabalık, zor, nefes. Bazı dalgaların tek bir teması olur | Ajan sayısı her dalgada düzenli artıyor, 10 dalgada bir Komutan geliyor | Hep aynı artış tahmin edilir ve yorucu olur | Yok | Küçük |
| 4 | **Yapıldı.** Vuruş ve zıplama basışı kısa süre hatırlanır (yaklaşık 0,12 sn) | Yalnızca bomba tuşu hatırlanıyor; hareket sırasında basılan kısa dokunuş kaybolabilir | Dokunmatikte erken basış çok olur, kaybolan basış "tuş çalışmıyor" hissi verir | Yok | Küçük |
| 5 | Seviye sonu notu (S, A, B, C): az hasar, uzun kombo, farklı silah kullanma | **Yapıldı:** bina notu (can, hasar, kombo) | Aynı seviyeyi yeniden oynatır, tek silaha yaslanmayı azaltır | Her seviye için bir harf | Küçük |
| 6 | Yamalara oynanışı değiştirenler eklenir: "son vuruş iter", "yakalanan bumerang patlar" gibi | Yamaların çoğu yüzde artışı: hasar, hız, cephane, kredi | Seçim oynayışı değiştirmiyorsa gerçek bir seçim değildir | Yok | Orta |
| 7 | Günün görevi: herkese aynı kurallarla tek deneme. Kaçırınca ceza ya da seri kaybı yok | Yok | Geri dönme sebebi verir; seri baskısı oyuncuya angarya gibi gelebiliyor | Çok az | Orta |
| 8 | Müzik dövüşe göre yoğunlaşır: Ajan çoksa davul katmanı eklenir | Yalnızca parça değişiyor (normal ve Komutan) | Tehlikeyi ekrana bakmadan hissettirir. Ses kodla üretildiği için dosya gerekmez | Çok az | Orta |
| 9 | **Yapıldı.** Ayarlara "Ekran sarsıntısı: açık / kapalı" | Kapatılamıyor | Hareketten rahatsız olanlar için temel bir seçenek | Yok | Çok küçük |

**Önerilen ilk paket: 1, 3, 4 ve 9 (yapıldı).** Oyunun hissini en çok bunlar değiştirir ve birlikte test edilebilir. İkinci paket: 2 ve 5. "Oyun fazla kolay" şikâyetine doğru cevap da budur: uyarı gelince hasar artırılabilir, çünkü darbeyi yiyen oyuncu nedenini görmüş olur.

## Zaten iyi olanlar, dokunmayalım

- Vuruşta kısa donma, sarsıntı ve parçacık var.
- Düşmanların farklı rolleri ve cephanelikte her silahın kendi işi var.
- İpuçları gerektiği anda bir kez çıkıyor. Apple'ın önerisi de adım adım ve kısa öğretmek.
- Reklam yalnızca oyuncu isterse açılıyor ve günlük sınırı var.
- Telefon arka plana geçince oyun duruyor ve kayıt alıyor.

## Yapmayalım

- **Gün serisi ve kaçırma korkusu:** Araştırmada bazı oyuncular bu ödülleri faydalı, bazıları zorunluluk gibi anlatıyor.
- **Can şişirme:** Dövüşü uzatır, zorlaştırmaz.
- **Kalıcı güç satışı:** Mağaza görünüş satmaya ve silah kiralamaya devam etsin; güç birikirse beceri önemini kaybeder.
- **Görünmez zorluk ayarı:** Araştırma sonuçları karışık. Metro zaten herkesi kendi sınırına götürüyor.

## RAM kuralları

- Oyunda yalnızca seçili manzara açılır; mağazadaki küçük önizlemeler mağaza kapanınca bırakılır. Altı yeni resim oyunun dosyasına yaklaşık 170 KB ekledi; açık olan tek resim bellekte yaklaşık 1 MB tutar (672 × 378 × 4 bayt).
- Yeni efektler var olan parçacık ve çizim kodunu kullanır, yeni tuval açmaz.
- Her karede yeni nesne üretilmez. Kaynaklar takılmanın yaygın nedeni olarak bunu gösteriyor.

## İncelenen 10 skill

Skill'ler yalnızca okundu, kurulmadı ve içlerindeki hiçbir kod çalıştırılmadı.

| Skill | Bize kalan |
|---|---|
| game-design | Ana döngü ilk 30 saniyede eğlenceli olmalı |
| game-design-core | Kaçırma korkusu ve öğretmeyen ceza uyarıları |
| combat-design | Basış hatırlama, saldırı uyarısı, toparlanma anı |
| game-ai-behavior | Düşman davranışını sıraya ve role bağlama |
| mobile-game-dev | Isınma, bellek baskısı ve yavaş açılış riskleri |
| game-audio | Aynı anda çalan ses sayısını sınırlama |
| game-monetization | Ekonomiyi baskıya değil isteğe dayandırma |
| game-ui-design | Büyük, net ve başparmağa yakın düğmeler |
| pixel-art-sprites | Az renk, okunur siluet |
| pixel-art-studio | Arka planın karakterden geri durması (yeni manzaralarda uygulandı) |

## Kaynaklar (100)

**Vuruş hissi**

1. [Oyun hissi üzerine derleme (Pichlmair, Johansen)](https://arxiv.org/pdf/2011.09201) (arxiv.org)
2. [Making a game feel juicy with simple effects](https://itch.io/blog/1059831/making-a-game-feel-juicy-with-simple-effects) (itch.io)
3. [Godot 4: screen shake and hit stop](https://dev.to/saltmire/godot-4-screen-shake-and-hit-stop-in-one-script-11eh) (dev.to)
4. [Squeezing more juice out of your game design](https://gamedeveloper.com/design/squeezing-more-juice-out-of-your-game-design-) (gamedeveloper.com)
5. [GxD 10 Game Feel](https://medienwissenschaft.uni-bayreuth.de/wp-content/uploads/GxD-10-Game-Feel.pdf) (medienwissenschaft.uni-bayreuth.de)

**Beat 'em up tasarımı**

6. [The Beat 'em Up Quality Checklist](https://www.patreon.com/posts/beat-em-up-134053125) (patreon.com)
7. [What makes a good beat 'em up game (forum)](https://gamedev.net/forums/topic/637975-what-makes-a-good-beat39em-up-game/) (gamedev.net)
8. [Beat 'em up](https://Www.wikipedia.org/wiki/Brawler) (wikipedia.org)
9. [Beat'em up game design tips](https://discussions.unity.com/t/beatem-up-game-design-tips/735976) (discussions.unity.com)
10. [Aztez: Difficulty in beat 'em ups](https://aztez.com/blog/2011/01/24/difficulty-in-beat-em-ups/) (aztez.com)

**Silah rolleri**

11. [Designing great hitboxes for a 2D beat-'em-up with swords and shields](https://www.gamedeveloper.com/design/designing-great-hitboxes-for-a-2d-beat--em-up-with-swords-and-shields) (gamedeveloper.com)
12. [5486 Somber Fighter GDD](https://gradex.staffs.ac.uk/wp-content/uploads/2025/05/5486_Somber-Fighter-GDD.pdf) (gradex.staffs.ac.uk)
13. [Rage development postmortem](https://www.gamedeveloper.com/design/-rage-development-postmortem) (gamedeveloper.com)
14. [The Fundamental Pillars of a Combat System](https://www.gamasutra.com/design/the-fundamental-pillars-of-a-combat-system) (gamasutra.com)
15. [Weapon switching   quality or quantity](https://gamedeveloper.com/design/weapon-switching---quality-or-quantity-) (gamedeveloper.com)

**Silah dengesi**

16. [The Weapons of Destiny](https://primagames.com/news/weapons-destiny) (primagames.com)
17. [Weapon balancing](https://devforum.roblox.com/t/weapon-balancing/1550293) (devforum.roblox.com)
18. [ARPG weapon types feedback (forum)](https://gamedev.net/forums/topic/697224-arpg-weapon-types-feedback/5381279/) (gamedev.net)
19. [Weapons and armor balance (forum)](https://gamedev.net/forums/topic/705638-weapons-and-armor-balance/5420931/) (gamedev.net)
20. [Re designing weapons](https://www.gamedeveloper.com/design/-re-designing-weapons) (gamedeveloper.com)

**Bölüm akışı**

21. [Streets of Rage 4 incelemesi](https://pcgamer.com/streets-of-rage-4-review) (pcgamer.com)
22. [Streets of Rage 4](https://segaretro.org/Sor4) (segaretro.org)
23. [Streets of Rage 4: How three studios revived a legendary series](https://blog.playstation.com/2020/04/30/streets-of-rage-4-how-three-studios-revived-a-legendary-series/) (blog.playstation.com)
24. [Streets of Rage 4/Development](https://segaretro.org/Streets_of_Rage_4/Development) (segaretro.org)
25. [Streets of Rage 4](https://Www.wikipedia.org/wiki/Streets_of_Rage_4) (wikipedia.org)

**Saldırı uyarısı ve adalet**

26. [Designing for difficulty readability in arpgs](https://www.gamedeveloper.com/game-platforms/designing-for-difficulty-readability-in-arpgs) (gamedeveloper.com)
27. [Enemy attacks and telegraphing](https://gamedeveloper.com/design/enemy-attacks-and-telegraphing) (gamedeveloper.com)
28. [Anatomy of an Enemy Attack in Dark Souls 3](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3) (gamedeveloper.com)
29. [Enemy intent telegraph](https://saschb2b.github.io/game-mechanics/concepts/enemy-intent-telegraph) (saschb2b.github.io)
30. [How to design enemy attack telegraphs](https://bugnet.io/blog/how-to-design-enemy-attack-telegraphs) (bugnet.io)

**Boss tasarımı**

31. [Boss Battle Design and Structure](https://www.gamedeveloper.com/design/boss-battle-design-and-structure) (gamedeveloper.com)
32. [Designing the perfect boss battle a game developers holy grail](https://itch.io/blog/1024105/designing-the-perfect-boss-battle-a-game-developers-holy-grail) (itch.io)
33. [Game boss design](https://gamedesignskills.com/game-design/game-boss-design/) (gamedesignskills.com)
34. [How to make a great boss fight](https://www.pcgamer.com/how-to-make-a-great-boss-fight) (pcgamer.com)
35. [Boss design](https://scoutski.github.io/posts/boss-design/) (scoutski.github.io)

**Akış ve zorluk**

36. [Exploring Dynamic Difficulty Adjustment in Videogames](https://arxiv.org/pdf/2007.07220) (arxiv.org)
37. [Zorluk ayarı çalışması (UCM)](https://docta.ucm.es/bitstreams/e5b278bd-dbb9-4145-b110-e034580c685d/download) (docta.ucm.es)
38. [Zorluk ve akış çalışması (PMC11289307)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11289307) (pmc.ncbi.nlm.nih.gov)
39. [Zorluk ve akış çalışması (PMC8943660)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8943660) (pmc.ncbi.nlm.nih.gov)
40. [Akış ve zorluk çalışması (Robb, Zhang)](https://cejsh.icm.edu.pl/cejsh/element/bwmeta1.element.desklight-b63cd1f4-ca47-41c1-a000-22d136588c5a/c/AL_2022-5-1_Study-1_Robb__Zhang__1_.pdf) (cejsh.icm.edu.pl)

**Oyun içi gelişim**

41. [Meta Upgrades](https://www.patreon.com/SleeperBuildDev/posts/meta-upgrades-116522196) (patreon.com)
42. [Meta as variety not power](https://saschb2b.github.io/game-mechanics/concepts/meta-as-variety-not-power) (saschb2b.github.io)
43. [The Emotions of Rogue-Lites](https://jboger.substack.com/p/the-emotions-of-rogue-lites) (jboger.substack.com)
44. [How to design a roguelite meta progression](https://bugnet.io/blog/how-to-design-a-roguelite-meta-progression) (bugnet.io)
45. [Roguelites items power scale game development vampire survivors](https://www.escapistmagazine.com/roguelites-items-power-scale-game-development-vampire-survivors/) (escapistmagazine.com)

**Dalga temposu**

46. [How to design a horde or wave survival mode](https://bugnet.io/blog/how-to-design-a-horde-or-wave-survival-mode) (bugnet.io)
47. [Trinity part 6 intensity ramps](https://www.gamedeveloper.com/design/trinity-part-6-intensity-ramps) (gamedeveloper.com)
48. [Beyond pacing games aren t hollywood](https://gamedeveloper.com/design/beyond-pacing-games-aren-t-hollywood) (gamedeveloper.com)
49. [How to Make Superb Survival Games](https://www.gamedeveloper.com/game-platforms/how-to-make-superb-survival-games) (gamedeveloper.com)
50. [Bölüm tasarımı çalışması (SMU Guildhall)](https://scholar.smu.edu/guildhall_leveldesign_etds/14) (scholar.smu.edu)

**Tepkili kontrol**

51. [Input buffering, coyote time](https://tooster.itch.io/chapter-01/devlog/560384/input-buffering-coyote-time) (tooster.itch.io)
52. [Your players hate missed jump inputs](https://gamedev.net/news/4298-your-players-hate-missed-jump-inputs-heres-why/) (gamedev.net)
53. [Input Buffering, Action Canceling, and also Forbidden Knowledge](https://medium.com/@yosispring/input-buffering-action-canceling-and-also-forbidden-knowledge-47a3f8a95151) (medium.com)
54. [Why Your Platformer's Coyote Time Unity Implementation Matters More Than You Thi](https://outscal.com/blog/coyote-time-unity-implementation) (outscal.com)
55. [Opinion dealing with designer input latency](https://gamedeveloper.com/design/opinion-dealing-with-designer-input-latency) (gamedeveloper.com)

**Tek el kullanımı**

56. [How to design for thumbs in the era of huge screens](https://gamedeveloper.com/design/how-to-design-for-thumbs-in-the-era-of-huge-screens) (gamedeveloper.com)
57. [Designing for mobile in fortnite](https://dev.epicgames.com/documentation/fortnite/designing-for-mobile-in-fortnite) (dev.epicgames.com)
58. [How To Design Mobile Apps For One-Hand Usage](https://smashingmagazine.com/2020/02/design-mobile-apps-one-hand-usage/) (smashingmagazine.com)
59. [Mobil kullanım bildirisi (CMS Conferences)](https://openaccess-api.cms-conferences.org/articles/download/978-1-964867-13-7_13) (openaccess-api.cms-conferences.org)
60. [How To Design Mobile Games For One Handed Play](https://bitesizebyte.blogspot.com/2026/01/how-to-design-mobile-games-for-one.html) (bitesizebyte.blogspot.com)

**İlk oyun ve geri dönüş**

61. [Onboarding for Games](https://developer.apple.com/app-store/onboarding-for-games/) (developer.apple.com)
62. [First impressions count creating the ultimate first time user experience](https://www.pocketgamer.biz/first-impressions-count-creating-the-ultimate-first-time-user-experience) (pocketgamer.biz)
63. [Growth Insights Series: Building Competency in New User Onboarding](https://developers.meta.com/horizon/blog/growth-insights-series-building-competency-new-user-onboarding/) (developers.meta.com)
64. [10 first time user experience tips games](https://unity.com/how-to/10-first-time-user-experience-tips-games) (unity.com)
65. [Onboarding](https://create.roblox.com/docs/en-us/production/game-design/onboarding) (create.roblox.com)

**Ödüllü reklam**

66. [The fundamentals of rewarded video ad placements](https://unity.com/blog/the-fundamentals-of-rewarded-video-ad-placements) (unity.com)
67. [Rewarded ad systems: Are they right for your game and how to implement them](https://unity.com/en/blog/rewarded-ad-systems) (unity.com)
68. [Understanding rewarded video ads](https://www.adjust.com/blog/understanding-rewarded-video-ads) (adjust.com)
69. [How to level up your rewarded video monetization](https://unity.com/blog/how-to-level-up-your-rewarded-video-monetization) (unity.com)

**Günlük görev ve etik**

70. [Daily Quests or Daily Pests? (Frommel, Mandryk)](https://research-portal.uu.nl/ws/files/140472596/3549489.pdf) (research-portal.uu.nl)
71. [Designing A Streak System: The UX And Psychology Of Streaks](https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/) (smashingmagazine.com)
72. [Beyond streaks and nudges: ethical gamification](https://uxdesign.cc/beyond-streaks-and-nudges-ethical-gamification-ai-design-1c4f6e8ef2cc) (uxdesign.cc)
73. [Gamification or manipulation?](https://uxmag.com/articles/gamification-or-manipulation-understanding-the-ethics-of-engagement-loops) (uxmag.com)
74. [Oyunlarda aldatıcı tasarım (Wang ve diğerleri)](https://eprints.bournemouth.ac.uk/42451/1/PACMHCIv10i7-4290.pdf) (eprints.bournemouth.ac.uk)

**Oyuncu motivasyonu**

75. [Rekabet ve oyuncu motivasyonu (PMC12412733)](https://pmc.ncbi.nlm.nih.gov/articles/PMC12412733/) (pmc.ncbi.nlm.nih.gov)
76. [Change is Hard: Consistent Player Behavior Across Games with Conflicting Incenti](https://arxiv.org/pdf/2603.16136) (arxiv.org)
77. [Self-Determination Theory and HCI Games Research:](https://arxiv.org/html/2405.12639v1) (arxiv.org)
78. [Öz belirleme kuramı makalesi (Rochester)](https://www.rochester.edu/warner/lida/wp-content/uploads/2022/11/02bfe513dd59366750000000.pdf) (rochester.edu)

**Not ve ustalık**

79. [Ranking System](https://giantbomb.com/wiki/Concepts/Ranking_System) (giantbomb.com)
80. [Style Meters and Play Aesthetics in Death of a Wish](https://www.gamedeveloper.com/design/style-meters-and-play-aesthetics-in-death-of-a-wish) (gamedeveloper.com)
81. [Oyun tasarımı çalışması (AUT)](https://openrepository.aut.ac.nz/bitstreams/12bd506f-892d-472f-bf7b-530234a09e53/download) (openrepository.aut.ac.nz)
82. [DiGRA bildirisi](https://dl.digra.org/index.php/dl/article/download/2805/2789/2848) (dl.digra.org)
83. [Gameplay Grading](https://tvtropes.org/pmwiki/pmwiki.php/Main/GameplayGrading) (tvtropes.org)

**Çevre ve tuzaklar**

84. [Öğrenci projesi: tuzaklı arena](https://gradex.staffs.ac.uk/wp-content/uploads/2026/04/5521_FYP-presentation.pdf) (gradex.staffs.ac.uk)
85. [Level design for melee combat systems](https://gamedeveloper.com/design/level-design-for-melee-combat-systems) (gamedeveloper.com)
86. [Environmental Hazards](https://randomaccessmayhem.wiki.gg/wiki/Environmental_Hazards) (randomaccessmayhem.wiki.gg)
87. [How brigador killers makes blowing up buildings part of the strategy](https://80.lv/articles/how-brigador-killers-makes-blowing-up-buildings-part-of-the-strategy) (80.lv)
88. [Designing for destruction part 1 the cost of destruction](https://www.gamedeveloper.com/design/designing-for-destruction-part-1-the-cost-of-destruction) (gamedeveloper.com)

**Uyarlanan müzik**

89. [Adaptive music](https://en.wikipedia.org/wiki/Adaptive_music) (en.wikipedia.org)
90. [The history of adaptive music in video games](https://splice.com/blog/adaptive-music-video-games/) (splice.com)
91. [Adaptive music in competitive games](https://gamedeveloper.com/audio/adaptive-music-in-competitive-games) (gamedeveloper.com)
92. [Video game audio under the hood eon altar music system](https://www.gamedeveloper.com/audio/video-game-audio-under-the-hood-eon-altar-music-system-) (gamedeveloper.com)

**Erişilebilirlik**

93. [Accessibility basics: How to make your game more accessible](https://unity.com/blog/video-game-accessibility-basics) (unity.com)
94. [The top ten things developers need to do to make games accessible](https://gameinformer.com/b/features/archive/2012/08/10/the-top-ten-things-developers-need-to-do-to-make-games-accessible.aspx) (gameinformer.com)
95. [5 often overlooked videogame accessibility features](https://www.pcgamer.com/5-often-overlooked-videogame-accessibility-features/) (pcgamer.com)
96. [Developer accessibility resources V1.5](https://learn.microsoft.com/gaming/accessibility/developer-resources) (learn.microsoft.com)

**Performans ve RAM**

97. [Optimizing your JavaScript game for Firefox OS](https://hacks.mozilla.org/2013/05/optimizing-your-javascript-game-for-firefox-os/) (hacks.mozilla.org)
98. [Structuring a Zero-Allocation Game Loop in HTML5 Canvas Architectures](https://habr.com/en/articles/1112416/) (habr.com)
99. [Optimizing canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas) (developer.mozilla.org)
100. [Canvas performance](https://web.dev/articles/canvas-performance/) (web.dev)


## Yayın öncesi ek inceleme: ilk dakika, hikâye, arayüz

Bu kaynakların arama özetleri okundu; oyunlar oynanmadı.

| Ders | Kaynak | RosaBullets'ta |
|---|---|---|
| İlk açılışta menü yerine oyun; ders gerektiği anda | [Apple, Onboarding for Games](https://developer.apple.com/app-store/onboarding-for-games/), [Poki, Easy access](https://developers.poki.com/guide/easy-access) | İlk OYNA doğrudan binaya gider, dersler telsizden tek tek gelir |
| Görev telsizle ya da telefonla verilir, karakter oyunun içinde tanınır | [Katana Zero incelemesi](https://www.pcgamer.com/katana-zero-review/), [Hotline Miami anlatı incelemesi](https://media.gdcvault.com/gdc2015/GameNarrativeReview/Oskarsson_HotlineMiami.pdf) | Rosa ve Komutan telsizde konuşur, dövüş durmaz |
| Kısa ve keskin atışma sevilir | [River City Girls incelemesi](https://rpgamer.com/review/river-city-girls-review/) | Cümleler en çok iki üç satır |
| Bölüm notu tekrar oynatır | [Streets of Rage 4](https://www.wikipedia.org/wiki/Streets_of_Rage_4) | S / A / B / C bina notu |
| Dokunmatik düğmeler duruma göre görünür | [Apple, Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls.md) | Arabada tuş yok, boş çanta gözü yok, AL düğmesi FIRLAT'a döner |
| Oyun alanının ortası ve alt ortası sade kalır, tek ana bilgi kümesi | [game-ui-frontend skili](https://github.com/openai/plugins) | Başlık üst bantta, can ve odak tek köşede |

Metni okunan skiller: game-ui-frontend (openai/plugins), game-ui-design (omer-metin/skills-for-antigravity), ux-design (Donchitos/Claude-Code-Game-Studios). Hiçbiri kurulmadı ya da çalıştırılmadı.
