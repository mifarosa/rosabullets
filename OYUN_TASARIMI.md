# RosaBullets: Oyun tasarımı

Bu belge oyunun neden böyle kurulduğunu anlatır. Kurallar ve sayılar README'dedir; burada gerekçeler var.

## 1. Oyuncu bu oyunu neden oynar?

**Tek cümle:** Otto, Rosa'nın telsiz yönlendirmesiyle Rosacity binalarını tek tek temizler ve her binada kök anahtarın bir parçasını alır. Her bina bir bölüm, her bölüm beş dalga. Binalar arasında araba Otto'yu yoldan bir sonrakine taşır; ekran kararmaz, dünya akar. İlk bina Rosacity Kulesi'dir, sonrakilerin adları üretilir (ör. Nodion Veri Merkezi). Oyun sınırsızdır.

Oyuncu üç şey için oynar:

1. **Net bir hedef.** Ekranda hep "SEVİYE 12" ve dalga yazar. İlk hedef 40. seviye (Rosacity çöker); ondan sonrası "ne kadar uzağa gidebilirim" yarışıdır.
2. **Kısa, temiz zaferler.** Bir dalga 30-60 saniye sürer. Her dalga sonunda "DALGA TEMİZ", her bina sonunda "BİNA TEMİZ" ve bir can. Oyuncu kısa aralıklarla ödül alır.
3. **Gösterilebilir ilerleme.** En iyi seviye kaydedilir. Oyun bitince PAYLAŞ düğmesi "RosaBullets · SEVİYE 63 · TUR 2" yazısını arkadaşına gönderir. Sınır olmadığı için "ben 63'e geldim, sen?" karşılaştırması hiç bitmez; bu oyunun kendi reklamıdır.

## 2. Önceki sürümde ne yanlıştı?

| Şikâyet | Sebep | Çözüm |
|---|---|---|
| Oyun çok hızlanıyor | Her 10 öldürmede seviye atlıyordu, seviye arttıkça Ajanlar sıklaşıyordu. Hızlı oynayan kendini cezalandırıyordu. | Seviye öldürmeyle değil dalgayla ilerler. Bir dalganın düşman sayısı sabittir. |
| Yedek çok geliyor | Telsiz alarmı 2-3 ekstra Ajan ekliyordu. | Alarm yeni düşman eklemez; dalgadaki sıradaki düşmanı hemen getirir. |
| Çok adam geliyor | Sahada sınırsız Ajan birikebiliyordu. | Aynı anda en fazla 4 (ilk dört bina) ile 5 (son dört bina) düşman sahadadır. |
| Çok stun yiyip kalıyorum | Art arda vuruşlar sersemlemeyi sürekli yeniliyordu. | Vurulunca 0,6 saniye dokunulmazlık; sersemleme en fazla 6 kare (~0,15 sn). |
| Uzaktan vuran sinir ediyor | Nişancı 3. seviyeden sonra her yerde, sık ve sert vuruyordu. | Nişancı yalnızca brifingde yazan 6 dalgada çıkar. Nişan 2,6 sn, hasar 15. |
| Para çok kolay | Her Ajan kredi veriyordu, ödüller yüksekti. | Sıradan Ajan 0 kredi. Hız fiyatları ◆600 / ◆1500. Tam kampanya ~600-800 kredi. |
| Bölüm geçişleri saçma | Komutan rastgele bir anda geliyordu, harita sırası belirsizdi, lanet ve görev zar atıyordu. | Sabit sıra, sabit dalgalar, her binadan önce brifing. |
| "AI kafasına göre yapmış" hissi | Hiçbir şey önceden bilinmiyordu. | Bütün içerik tek tabloda (ROSTER). Oyuncu her şeyi brifingde görür. |

## 3. İlke: zorlamadan heyecan

- **Belirsizlik değil, bilgi.** Oyuncu ne geleceğini bilir, nasıl karşılayacağını planlar. Heyecan sürprizden değil, bilinen tehdidin üstesinden gelmekten doğar.
- **Az ama anlamlı düşman.** Aynı anda 4-5 düşman, her biri farklı davranır (koşucu hızlı, kalkanlı arkadan vurulur, iri ağır vurur, drone havada). Kalabalık değil, çeşitlilik.
- **Can kazanılır, verilmez.** Oyun yedek cansız başlar; yedek can iyi oyunun ödülüdür (bina notu A ya da S) ve en fazla 3 tane birikir. Bina çökerse yalnızca o bina baştan başlar. Kayıttan devam edince tam kalınan ana dönülür.
- **Ritim.** Dalga (çatışma) → 3 sn mola + malzeme → sonraki dalga. Her binanın 3. dalgasında kod yaması seçimi, 5. dalgasında Komutan binanın çıkışındaki arabasına gelir ve 4-5 adamını sırayla Otto'nun üstüne yollar. Bu tepe noktası her binada aynı yerde, oyuncu onu bekler. Ajanların her saldırısı önceden bellidir ve aynı anda en çok ikisi saldırır; bunun karşılığında vuruşları 1,5 kat serttir. Komutan üç evrelidir (kılıç, hücum, telsiz): her hamlesi önceden bellidir, kaçıran değil okuyan kazanır. Test oyuncularıyla ölçüldü: uyarıyı okuyan 0-29, durmadan vuran 31-416 hasar yiyor. Hepsi düşünce Otto arabaya biner ve yolculuk sıradaki binaya akar.

## 4. Kampanya: 8 bina × 5 dalga, sınırsız tur

Harfler: A Ajan, R Koşucu, G Silahlı, S Kalkanlı, B İri, D Drone, N Nişancı, K Komutan.

| # | Bina | 1 | 2 | 3 | 4 | 5 | Aynı anda | Özel |
|---|---|---|---|---|---|---|---|---|
| 1 | Rosacity Kulesi | 6A | 6A 2R | 6A 2R 1G | 6A 2R 2G | K 4A | 4 | Öğretici, tehlike yok |
| 2 | Rosacity Plaza | 5A 1G | 5A 2R 1G | 4A 2G 1D 1R | 5A 2R 2G | K 2R 2G | 4 | Telsiz alarmı başlar |
| 3 | Veri Merkezi | 5A 1S | 4A 2G 1S | 2A 3R 2S 1D | 5A 2G 2S | K 2S 2G | 4 | Lazerler başlar |
| 4 | Şantiye | 5A 1B | 2A 3R 2G 1B | 4A 2S 1B 1D | 4A 2G 2B | K 1B 2G 1R | 4 | Kasa; rehine görevi (3. dalga) |
| 5 | Metro İstasyonu | 5A 1N | 3R 2G 1S | 3A 2B 1N | 3A 2G 2S 1D | K 2G 2S | 5 | İlk nişancı; trenler |
| 6 | Otopark | 4A 2R 1G | 3G 2S 1N | 3A 2B 2D | 4R 2G 2S | K 1B 2S 2G | 5 | Lanet: KARANLIK |
| 7 | Fabrika | 4A 2G 1B | 3R 2S 1N 1D | 3A 2B 2G | 4A 2S 2G 1N | K 2B 2G 1R | 5 | Bantlar, presler; rehine görevi (2. dalga) |
| 8 | Hastane | 4A 2G 2S | 3R 2B 1N 1D | 4A 2G 2S 1D | 3B 3G 2S | K 2G 2B 1S | 5 | Lanet: İLAÇSIZ; rehine görevi (3. dalga) |

Bir dalga 3-9 düşmandır. Dalga açılınca ilk grup (sahadaki tavan kadar) 0,3 saniye arayla hemen iner, kalanlar 1,1 saniye arayla gelir. İlk tur 275 düşman, 8 Komutan.

### Turlar (41. seviyeden sonra)
Tablo aynı kalır, sayılar büyür. Tur numarası t (Tur 1 için t = 0):

| | Tur 1 | Tur 2 | Tur 3 | Tur 4 | Tur 5+ |
|---|---|---|---|---|---|
| Dalga düşman sayısı | ×1 | ~×1,35 | ~×1,7 | ~×2,05 | her turda +%35 |
| Aynı anda sahada | 4-5 | 5-6 | 6-7 | 7-8 | 7-8 (tavan) |
| Ajan canı | ×1 | ×1,2 | ×1,4 | ×1,6 | her turda +%20 |
| Ajan vuruşu | ×1 | ×1,1 | ×1,2 | ×1,3 | her turda +%10 |

Tur 2'den itibaren telsiz, lazer ve kasa her binada vardır. Lanet ve rehine görevleri aynı binalarda tekrar gelir. A ve S notları yedek can vermeyi sürdürür, böylece iyi oynayan oyuncu birkaç tur dayanabilir. Artış durmaz: bir noktada herkes düşer, soru kimin daha uzağa gittiğidir.

### Her dalganın başında (sabit)
- Can %80'in altındaysa ilk yardım çantası.
- Bomba 2'den azsa cephane sandığı (silahın yarısını doldurur).
- 2. dalgada binaya göre bir silah.
- 3. dalgada kod yaması seçimi ve bir güç eşyası (zaman durdurma ya da temizleme, binadan binaya değişir).

### Binalar arası akış
- **Varış:** Otto arabayla gelir, binanın girişinde iner, araba geri gider. Ekranda binanın adı, dalga yolu ve yeni tehlikeler, altta Rosa'nın telsizi görünür. Bu sırada can çubuğu ve tuşlar gizlidir. Ekran kararmaz.
- **Çıkış:** 5. dalgada çıkıştaki yola bir araba gelir, Komutan ve 3 adamı yanında bekler. Otto yaklaşana kadar yerlerinden ayrılmazlar. Hepsi düşünce arabanın üstünde yeşil ok çıkar; Otto arabaya yürüyünce biner ve araba yola çıkar.
- **Bellek:** Aynı anda yalnızca bir bina ve iki yanındaki yol bellektedir. Araba yolda giderken eski bina bırakılır, yenisi kurulur; ekranda o an yalnızca yol görünür. Bina görüntüsü yalnızca bina genişliğinde önbelleğe alınır, yol her karede yalnızca görünen kısmı için çizilir.
- **İsimler:** Her binanın numarasından sabit bir isim üretilir (aynı numara hep aynı isim). Kayıt, paylaşma ve brifing bu ismi kullanır.

## 4b. Metro modu: dik ekran, tek el, sonsuz dalga

Kampanya oturup yatay oynanır. Metro modu ise yolda, telefon dik ve tek elde, birkaç dakikalık oyunlar içindir. Bu yüzden:

- **Tek bina, tek hedef:** Araba yolculuğu, brifing ve kayıt slotu yoktur. Metro İstasyonu'nda dalgalar bitene kadar değil, Otto düşene kadar gelir. Ölçü yalnızca skordur; en iyisi saklanır ve menüde görünür, oyuncu kendi rekorunu kovalar.
- **Yolculuk biter, oyun kalır:** Durağa gelince oyun yarıda bırakılabilir. Tek bir yarım oyun saklanır ve mod açılınca devam edilsin mi diye sorulur.
- **Başparmağa göre kontrol:** Parmağın değdiği yerde joystick açılır, bırakınca Otto durur. Sabit bir ped aramaya gerek kalmaz, telefon nasıl tutulursa tutulsun başparmak nereye düşerse orası kumandadır. Vuruş otomatik olduğu için oyuncunun kararı yalnızca nereye gideceği, neyi alacağı (S) ve ne zaman bomba ya da RT kullanacağıdır.
- **Zorluk dalga dalga artar:** Beşli turlar vardır: ısınma, karışık, kalabalık, baskın, doruk. Baskı yükselir, doruğa çıkar, sonra bırakır; her tur öncekinden yüksekten başlar. Yeni düşman türleri birer birer katılır, 9. dalgadan sonra can da artar. Her 10. dalgada Komutan gelir, her 5 dalgada bir yedek can gelir (en fazla 3): uzun koşu hem zorlaşır hem ara ara nefes aldırır.

## 5. Ekonomi

Kredi (◆) kalıcıdır, mağazada harcanır (kıyafet, kiralık silah, Otto hızı). Her ödül cüzdana %45 oranında (PAY_RATE) geçer, küsurat birikir. Amaç tek oyunda zengin olmak değil, bir mağaza hedefine yaklaşık on oyunda ulaşmaktır; oyun akıcı olduğu için on oyun kısa sürer.

| Kaynak | Kredi |
|---|---|
| Sıradan Ajan | 0 |
| Koşucu / Silahlı / Kalkanlı / Drone | 1 |
| İri / Nişancı | 2 |
| Komutan | 15 |
| Dalga temizlemek | 2 |
| Bina temizlemek | 10 + 5 × bina sırası (10…45) |
| Gizli oda / kasa | 8 / 20 |
| Rehine görevi | 25 |

**Kredinin amacı oyuncuyu oyuna bağlamaktır, zorlamak değil.** Bu yüzden fiyatlar iki katmanlıdır:
- **Yakın ödül (◆100-600):** Karakterin saçı, saç rengi, sakalı, gözlüğü, üstü, altı. En ucuzları birkaç binalık, pahalıları bir iki oyunluk hedeftir. Gövde ve ten ücretsizdir, her gövde kendi saçıyla gelir; yani herkes kendine benzeyen bir Otto'yla başlar, tarz satın alınır.
- **Prestij hedefi (◆400-10000 + başarı):** Manzaralar, kıyafetler ve renkler. İyi oyuncu yama ve 2 kat kredi reklamıyla iki turda ◆2000'i geçer; yalnızca kredi isteyen bir mağaza ona birkaç oyunda biterdi. Bu yüzden değerli ürünler kredinin yanında bir **başarı** da ister (bkz. 5b).
- **Kiralık silahlar (sürekli gider):** Başlangıç silahı satın alınmaz, 2-3 ellik paketlerle kiralanır (◆150-1500). Fiyat kazanca göre konur: bir bina ◆20-40, iyi bir 4 binalık oyun ◆150-200 getirir (2 kat kredi reklamıyla iki katı). Tabancayla bir el aşağı yukarı iyi bir oyunun kazancı kadardır; pompalı ve fazör birkaç oyunluk hedeftir, en kısa yol reklamdır. Kalıcı bir silah bir kez alınınca oyunu kolaylaştırıp krediyi anlamsız kılıyordu. Kirada kredi hep bir işe yarar: iyi bir silahla başlamak her seferinde ya kredi ya reklam ister.
  - *Her silahın bir işi var:* Nunçaku hız, mızrak menzil, balyoz kalkan ve ağır vuruş, bumerang isabet ve yakalama, seri tüfek kalabalık içindir. Hiçbiri ötekinin pahalı kopyası değildir; seçim gidilen binaya göre yapılır.
  - *Tadımlık:* Yeni oyuncu bir el tabancayla başlar; yumruğa dönünce farkı hisseder (kayıptan kaçınma).
  - *Doğru anda teklif:* Kiralık silahı biten oyuncuya, kaybettiği anda oyun sonu ekranında "reklam izle, sonraki oyuna tabancayla başla" çıkar. Reklam, oyuncunun zaten istediği bir şeyi verdiği için izlenir.
  - *Ağır silahlar reklamla kiralanmaz:* Bumerang, balyoz, pompalı, seri tüfek ve fazör yalnızca krediyle kiralanır; bunlar biriktirme hedefidir ve 2 kat kredi reklamını anlamlı kılar.
- **Teknik oyun:** Ajan yumruğu 2 hasar verirken Otto'nun 100 canı vardı: yaklaşık 50 vuruş, yani kalabalığın içine dalmak cezasızdı. Ajan hasarı artık 1,7 kat (`ENEMY_DMG`), vurulma sonrası dokunulmazlık 0,35 sn, aynı anda sahadaki Ajan 1 fazla ve ilk yardım kıt (yalnızca can 45'in altındaysa ya da tek numaralı dalgada 70'in altındaysa düşer). Güç sıralaması doğru: kalabalığı bombayla ya da Rosa Time ile böl, silahını koru, hasar almadan vurmak için mesafeyi kullan. Ölçüm: yalnızca yürüyüp vuran bir bot artık 1. binada can kaybediyor, önceden geçiyordu.
- **Kıtlık:** Tabancada 60 mermi vardı, sandıklar da hep dolduruyordu; oyun silahla bitiyordu. Artık ateşli silahlar 5-10 mermi taşır, sandık yarısını doldurur, yenilen Ajanın silahı onda üç ihtimalle ve en çok 3 mermiyle kalır. Silah bir çözüm değil, doğru an için saklanan bir araçtır; asıl iş yumruk, zamanlama ve eşyadır. Yama, ustalık ve setler küçük adımlardır: güç birikir ama oyunu tek başına çözmez.
- **Ekran dışından ateş yok:** Ajanlar en çok 180 birimden ateş eder, yani Otto'nun görebildiği yerden. Baskı artar, sürpriz artmaz.
- **Zorluk ve reklam:** Koşu 1 bombayla başlar (önceden 3 ve bir mayın), sandıklar +2 bomba verir, Ajanlar biraz daha dayanıklı ve hızlı karar verir. Bomba kıt olunca güç paketi reklamı (+2 bomba) da bir anlam kazanır.

Ölçüm (%45 oranla, hiç ölmeyen bot): 1 tur ~350 kredi, iki kredi yamasıyla 510-600; 2 tur 750-940, yamayla 1120-1400. 2 kat reklamı bunları ikiye katlar. İlk binada düşen oyuncu 20-40 alır.

## 5b. Hedefler: oyuncu ne için oynuyor

Kredi tek başına amaç olamaz: iyi oyuncuda çabuk birikir, reklamla ikiye katlanır. Amaç, **becerinin kanıtı** olan bir şeyi kazanmaktır. `goals.js` bunu tek kuralla yürütür:

- **Ucuz ürün yalnızca kredi ister, değerli ürün kredi ve başarı ister.** Reklam ya da uzun oyun krediyi getirir ama başarıyı getirmez.
- **Başarılar oyunun farklı yanlarını oynatır:** kampanya seviyesi, Metro dalgası, en uzun kombo, indirilen Komutan, indirilen Ajan, silah ustalığı. Tek bir tarzla mağaza bitmez.
- **Her an tek bir hedef vardır.** Oyuncu mağazada alamadığı bir ürüne dokunursa hedefi o olur; seçmediyse henüz alamadığı en ucuz ürün gösterilir. Menü, mağaza ve oyun sonu kartı ne kadar kaldığını çubukla yazar: kaybeden oyuncu bir sonraki oyunun sebebini o anda görür.
- **Alınmış ürünler geri alınmaz.** Eski oyuncuların başarıları eski skorlarından başlatılır.

| Başarı | Ürünler (kredi) |
|---|---|
| Seviye | Güneşli 10 (800), Çöl 15 (1000), Terminal 20 (800), İstanbul 25 (2000), Paris 30 (4000), Altın kıyafet 40 (4000), Uzay 50 (8000), New York 60 (10000), Glitch 80 (8000) |
| Metro dalgası | Denizaltı 10 (1400), Karlı 15 (1600), Hayalet 25 (2000), Kuzey Işıkları 40 (6000) |
| Kombo | Kar Beyaz 40 (1200), Şeker Diyarı 60 (5000), Gökkuşağı mermi 80 (3000) |
| Komutan | Yağmurlu 5 (1200), Japon Bahçesi 15 (2500), Kapadokya 20 (3000) |
| Ajan | Kızıl Hata 300 (400) |
| Ustalık | Neon silah 3 (1200), Altın silah 5 (3000) |

## 6. İlerleme ve paylaşma

- **En iyi seviye** (ör. 63) cihazda saklanır, ana menüde "EN İYİ: SEVİYE 63" görünür.
- Yeni koşu, ulaşılan herhangi bir binadan başlayabilir. Bu sayede 6. binaya gelen oyuncu her seferinde Kule'den başlamak zorunda kalmaz. Tur 2'ye ise ancak tek koşuda sekiz binayı geçerek ulaşılır.
- Sonuç ekranı: ulaşılan seviye, bina, dalga, skor, en iyi seviye ve PAYLAŞ. Telefonda paylaşma menüsü açılır; tarayıcıda panoya kopyalanır.
- 40. seviyede "ROSACITY ÇÖKTÜ!", ardından bitiş sahnesi ve TUR 2.

## 6b. Yayın düzeni: ilk dakika, hikâye, arayüz

**İlk dakika.** Yeni oyuncu ilk yumruğa beş ekrandan (menü, slot, isim, harita, brifing) geçerek ulaşıyordu. Şimdi iki dokunuş var: OYNA ve isterse GEÇ. Dersler birer birer ve gerektiği anda gelir: "VUR" ancak ilk Ajan yaklaşınca öğretilir, dalga başlığının üstüne binmez.

**Hikâye.** Rosa şehrin sesiydi; insanları dinlemeyi reddettiği için sekiz parçaya bölündü ve her parça bir Komutana verildi. Kök anahtarın parçaları onun parçalarıdır. Her binada dört kısa an vardır:

| An | Kim | Ne işe yarar |
|---|---|---|
| Varış | Rosa | Hedef ve binadaki yeni tehlike |
| 2. dalgadan sonra | Rosa | Nefes, espri, karakter |
| Komutan gelince | Komutan | Karşı taraf; yavaş yavaş gerçeği söyler |
| Parça alınınca | Rosa | Bir anı; hikâyeyi ilerletir |

Dönüm noktaları: 5. binada Rosa'nın bir yedeği olduğu, 7. binada sistem kapanırsa kendisinin de kapanacağı ortaya çıkar. Bitişte Rosa yedekten döner ve hâlâ "hayır" diyebilir; Rosacity de döner. Sonsuz turların nedeni budur.

**Arayüz kuralları.**
- Her ekranda tek bir pembe ana düğme olur. Metro yeşildir. Geri kalan her şey koyu ve sakindir; menüdeki dört kutunun rengi yalnızca ikonundadır.
- Tuşlarda harf değil resim vardır. Yerdeki eşyanın işareti düğmedeki el resmiyle aynıdır.
- Ekranın ortası Otto'nundur: dalga başlığı üst banttadır, telsiz alttadır.
- Henüz olmayan şey gösterilmez: çantanın boş gözleri, ilk menüdeki kredi ve hedef.
- Not kredi vermez. Ekonomi değişmesin, not yalnızca ustalık için kovalansın.

## 7. Bilinçli olarak yapılmayanlar

- **Zorluk ayarı yok:** Herkes aynı seviyeleri oynar; paylaşılan sayı herkes için aynı anlama gelir.
- **Rastgele lanet, rastgele görev yok:** Hepsi sabit binalarda, brifingde yazar.
- **Günlük meydan okuma yok (şimdilik):** Kampanya oturduktan sonra, aynı tabloyla "günün binası" olarak eklenebilir.
