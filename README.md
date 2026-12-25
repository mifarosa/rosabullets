# RosaBullets

Rosacity şehrinde geçen, 2000'lerin Flash beat 'em up oyunlarından ilham alan, tarayıcıda çalışan 2D piksel-art beat 'em up.

Tek dosya: `index.html` (HTML5 Canvas + Vanilla ES6 + Web Audio API). Harici görsel veya ses dosyası yoktur.

## Oynamak için
`index.html` dosyasını bir tarayıcıda açın.

**Telefonda:** Kampanya yatay, Metro modu dik oynanır; ekran oyuna girerken kendiliğinden döner, menüler iki yönde de açılır. Kampanyada kontroller oyunun üstüne yerleşir: solda yön pedi (◀ ▶ yürü, ▲ zıpla, ▼ alt kata in), sağda resimli üç düğme: yumruk (**VUR**), el (**AL**; bir şey taşırken **FIRLAT**) ve saat (**YAVAŞ**, yani Rosa Time). Bombalar ve güçler alttaki çantadadır; bir göz, içine ilk eşya girince belirir. Görüntü ekran oranına uyar, siyah boşluk kalmaz. Tarayıcı menüsündeki "Ana ekrana ekle" ile uygulama gibi açılabilir.

**Menü:** Oyna, Skorlar (en iyi 10 skor, sıra, öldürme, seviye, kombo ve tarih) ve Ayarlar.

**İlk oyun:** Hiç oynamamış birinin ilk OYNA dokunuşu doğrudan ilk binaya götürür; oyun 1. slota kendiliğinden kaydedilir. Slot, isim ve harita ekranları sonraki oyunlarda çıkar.

**Kayıtlar:** Ana menüdeki KAYITLAR (kayıt yokken OYNA) 4 kayıt slotunu açar. Boş bir slotta YENİ'ye basıp kayda isim verirsin. Koşu her dalga başında, duraklatınca, ana menüye dönünce, uygulama arka plana geçince ve her 5 saniyede bir otomatik kaydedilir. Ana menüdeki **DEVAM ET** en son oynanan oyunu (kampanya ya da Metro) tek dokunuşla tam kaldığı anda açar: aynı dalga, aynı düşmanlar ve canları, Otto'nun yeri, yerdeki eşyalar ve binadaki hasar. Otto ilk 2 saniye korunur; skor, öldürmeler, canlar, bomba, elindeki silah ve mermisi, kod yamaları korunur. Canlar bitince koşu kapanır ve slotta son skor ile seviye kalır. ✎ ismi değiştirir, ✕ iki dokunuşla siler.

**Ayarlar:** Dil (Türkçe / English), Otto hızı (yavaş / orta / hızlı), düşmana dönme, ipuçları, ses efektleri, müzik, grafik kalitesi (otomatik / yüksek / düşük; düşükte ekran daha az pikselle çizilir, hava efektleri azalır, zayıf Android telefonlar otomatikte doğrudan düşükte başlar), dokunmatik tuş boyutu, kontrol yönü (sağ / sol el), ekran sarsıntısı ve titreşim. Ayarlar, skorlar ve krediler cihazda saklanır.

**Zorluk ayarı yoktur:** Herkes aynı kampanyayı oynar; oyun yedek cansız başlar. Zorluk binadan binaya yavaşça artar; her binanın düşmanları önceden bellidir.

**Otto hızı kazanılır:** Otto YAVAŞ başlar. ORTA (◆600) ve HIZLI (◆1500) Ayarlar'daki hız satırından bir kez kredilerle açılır: kilitli düğmeye ilk dokunuş fiyatı sorar, ikinci dokunuş satın alır; kredi yetmezse YETERSİZ yazar.

**Kamera ve yol:** Otto ekranın hep ortasındadır. Binaların iki yanında uzun bir yol vardır. Koşu, Otto'nun arabayla binanın önüne gelmesiyle başlar.

**Ana menü:** Otto büyük hâliyle, o an seçili görünüş ve kıyafetle durur. Dokununca zıplar, el sallar ve selam verir.

**Karakter:** Ana menüdeki KARAKTER tuşu Otto'nun görünüşünü değiştirir. Her satırda ◀ ▶ ile seçilir, önizleme döner ve yürür. Kıyafetin renklerini mağazadaki kıyafet belirler, kesimini bu ekran.
- **Gövde:** Erkek, Kadın, Amca (göbekli), Dede ve Nine (hafif kambur). Gövde değişince uygun bir saç da gelir (kadına uzun saç, nineye topuz, yaşlılara gri saç).
- **Ten:** beş ton.
- **Saç:** kısa ücretsiz; kel ◆100, uzun ve topuz ◆150, kıvırcık ◆250, mohikan ◆400.
- **Saç rengi:** siyah ücretsiz; kahve ◆100, gri ◆150, sarı ve kızıl ◆200, beyaz ◆250, pembe ◆500.
- **Sakal:** yok ücretsiz; kirli sakal ◆100, bıyık ve keçi sakalı ◆200, sakal ◆300.
- **Gözlük:** klasik ve yok ücretsiz; yuvarlak ◆250, vizör ◆600.
- **Üst:** palto ücretsiz; tişört ◆300, yelek ◆400, ceket ◆500, kapüşonlu ◆600.
- **Alt:** pantolon ücretsiz; kot ◆250, şort ve etek ◆300, kargo ◆350.
- Gövdenin kendi saçı o gövdeyle ücretsizdir (kadında uzun, ninede topuz, yaşlılarda gri). Fiyat gelmeden önce takılmış parçalar oyuncuda kalır.
- Kilitli (sarı) parçalar denenebilir. TAMAM'a basınca bir kart seçilenleri, toplam fiyatı, paranı ve kalacak parayı gösterir: **SATIN AL**, **ALMADAN ÇIK** (Otto eski parçasıyla kalır, para gitmez) ya da **GERİ**. Fiyat düğmesi de aynı kartla sorar; sorulmadan hiçbir şey satın alınmaz.

**Mağaza:** Oyunda kazanılan krediler (◆) dört sekmede harcanır: Kıyafet, Cephanelik, Renk ve Manzara. Ekran kaydırılmaz: ekrana kaç kart sığıyorsa o kadarı gösterilir, kalanlar ◀ ▶ tuşları, ok tuşları ya da kaydırma hareketiyle gelir. Gerçek parayla satın alma yoktur.
- **Hedef:** Ucuz ürünler yalnızca kredi ister; değerli olanlar bir başarı da ister ve düğmelerinde ne kadar kaldığı yazar (ör. SEVİYE 22/60). Alamadığın bir ürüne dokununca **hedefin** olur: ana menü, mağaza ve oyun sonu kartı ilerlemeni çubukla gösterir, dokununca o ürünü açar. Hedef seçmezsen henüz alamadığın en ucuz ürün gösterilir. Seçtiğin hedef oyun sırasında hazır olursa ekranda bildirilir. Başarılar: kampanya seviyesi, Metro dalgası, en uzun kombo, indirilen Komutan ve Ajan, silah ustalığı.
- **Kıyafet:** Gece Mavisi, Rosa, Kızıl Hata, Terminal, Kar Beyaz, Hayalet, Altın ve renk değiştiren Glitch.
- **Cephanelik:** Başlangıç silahları satın alınmaz, **kiralanır**. Her paket birkaç el (oyun) sürer; seçili silahla başlayan her yeni oyun bir el yer, el bitince Otto yumrukla başlar. Fiyatlar: Sopa ◆150 / 3 el, Nunçaku ◆200 / 3 el, Tabanca ◆450 / 3 el, Mızrak ◆500 / 3 el, Katana ◆600 / 2 el, Bumerang ◆700 / 3 el, Balyoz ◆800 / 2 el, Pompalı ◆900 / 2 el, Seri Tüfek ◆1200 / 2 el, Fazör ◆1500 / 2 el. Sopa, Nunçaku, Tabanca, Mızrak ve Katana reklamla da 1 el kiralanır. Seçili silahın kartındaki düğme aynı silahtan bir paket daha kiralar. Kiralık silah her binada ve her yedek canda yeniden dolar. Kaydedilmiş bir oyuna devam etmek el yemez. Yeni oyuncu bir el tabancayla başlar; önceden satın alınmış silahlar 3'er ele çevrildi. Kartlarda kalan el ve ustalık yıldızları görünür.
- **Manzara:** Binaların arkasındaki manzara. **Gece Şehri** ücretsizdir; diğerleri bir kez alınır: Dağ ◆300, Ova ◆500, Güneşli ◆800, Çöl ◆1000, Yağmurlu ◆1200, Denizaltı ◆1400, Karlı ◆1600, İstanbul ◆2000, Japon Bahçesi ◆2500, Kapadokya ◆3000, Paris ◆4000, Şeker Diyarı ◆5000, Kuzey Işıkları ◆6000, Uzay ◆8000, New York ◆10000. Güneşli ve sonrası bir başarı da ister. Yağmur, kar, çiçek yaprakları ve kuzey ışıkları hareketlidir. Seçilen manzara ana menünün arka planında da görünür. Bellekte yalnızca seçili manzaranın tek bir şeridi tutulur.

## Klavye kontrolleri

| Tuş | İşlev |
|---|---|
| ← → | Yürü · aynı yöne iki kez dokun ya da SHIFT ile koş |
| ↑ / D | Zıpla (bir üst kata atla) |
| ↓ | Alt kata in (zeminden aşağı atla) |
| F | Seçili bombayı at |
| 1-6 | Çanta yuvaları: bomba, mayın, EMP, şok, zaman durdur, temizle |
| M / Tab | Taktik harita (oyun durur, ok tuşları ya da sürükleme ile etrafa bakılır) |
| A | Saldırı · ateş · fırlat (basılı tut: kombo, koşarken: uçan saldırı) |
| S | Masa, sandalye ya da Ajan kaldır (silah, bomba ve çantalar üstünden geçince kendiliğinden alınır) |
| Space | Rosa Time (odak barı dolunca) |
| ESC / P | Duraklat |

Telefonda yön pedini kenara kadar itmek koşturur.

### Telefonda tuş düzeni (Ayarlar)

- **Hareket: YÖN PEDİ** (varsayılan) klasik düzen: dört yönlü ped; ▲ zıplatır, ▼ alt kata indirir. Ayrı bir zıplama tuşu yoktur.
- **Hareket: KAYDIRMA** pedde yalnızca ◀ ▶ kalır. Yukarı kaydırmak zıplatır, aşağı kaydırmak alt kata indirir; ekranın boş bir yerinde ya da pedin üstünde kaydırılabilir. Joystick yoktur.
- **Silah önceliği:** Üstünden geçince silah yalnızca daha iyiyse alınır. Her ateşli silah her yakın dövüş silahından üstündür (tabanca varken katana ya da boru alınmaz); kendi grubunda güçlü olan kazanır: Sopa < Çelik boru < Katana, Tabanca < Fazör < Pompalı. Mermi bitince her silah alınır. İstersen S ile elle değiştirebilirsin.
- **Oto vuruş:** açıkken aynı kattaki yakın Ajana (silahlıyken menzildekine) kendiliğinden vurulur; A tuşu yine çalışır.
- **Düzen SAĞ / SOL** ve **tuş boyutu** solaklar ve büyük ekranlar içindir.

## Metro modu

Ana menüdeki **METRO MODU**, telefon dik tutulup tek elle, yolda oynansın diye yapıldı. Tek bina vardır: Metro İstasyonu. Dalgalar bitmez, her beş dalgalık tur bir öncekinden kalabalık ve serttir; amaç en yüksek skoru yapmaktır.

- **Tanıtım:** Mod başlamadan önce bir kart, modun yolda tek elle oynamak için olduğunu, haritayı (raylı katlar, tren uyarısı, asansör) ve asıl akışlı oyunun OYNA'daki kampanya olduğunu anlatır.
- **Kaldığın yerden devam:** Yarım kalan oyun saklanır (duraklatınca, menüye dönünce, uygulama kapanınca). METRO MODU'na tekrar basınca kart, kaldığın yerden devam etmek isteyip istemediğini sorar: **DEVAM ET** tam kaldığın andan sürdürür (ana menüdeki DEVAM ET de Metro'yu açar); **YENİ OYUN** 1. dalgadan başlar. Bu kayıt kampanyanın slotlarından ayrıdır ve Otto'nun son canı gidince silinir.
- **Kontrol (tek başparmak):** Başparmağını ekranın herhangi bir yerine koyunca orada joystick açılır. Sağa sola sürmek yürütür, kenara kadar itmek koşturur, yukarı zıplatır, aşağı alt kata indirir. Parmağı kaldırınca Otto durur. Tuşların üstünde joystick açılmaz.
- **Vuruş otomatiktir:** Menzile giren Ajana Otto kendiliğinden vurur, vur tuşu yoktur.
- **AL / FIRLAT:** Yerdeki eşyayı kaldırır ya da elindeki silahı yerdekiyle değiştirir. Otto bir şey kaldırmışsa (masa, sandalye, Ajan) düğme FIRLAT olur ve onu fırlatır. Yanında **YAVAŞ** (Rosa Time) durur.
- **Bombalar yanda:** Çanta (bomba, mayın, EMP, şok, zaman durdurma, temizleme) ekranın sağ kenarında dikey sıradır; sol el düzeninde sola geçer.
- **Dalgalar beşli turlarla gelir:** ısınma (az düşman), karışık, kalabalık (çok ama sıradan Ajan), baskın (bir tür öne çıkar: sırayla Koşucu, Kalkanlı, Silahlı, İri) ve doruk (en zor). Sonraki tur yine ısınmayla ama daha yüksekten başlar. 1. dalgada 5 Ajan vardır, turlar boyunca dalga başına ortalama 1,6 düşman eklenir. Koşucu 2., silahlı 3., kalkanlı 4., drone 5., iri 6., nişancı 8. dalgadan itibaren gelir. Her 10. dalgada Komutan da gelir. 9. dalgadan sonra her dalga Ajanların canını %6 artırır.
- **Ödüller:** Dalga temizlemek 100 × dalga puan ve kredi verir, her 5 dalgada bir yedek can gelir (en fazla 3). İlk yardım, bomba sandığı, silah ve güç eşyaları seyrek düşer; her 5 dalgada bir kod yaması seçilir.
- **Rekor:** Metro skorları kampanya tablosundan ayrı tutulur. Rekor oyun içinde üst köşede (yer varsa), menüdeki METRO MODU düğmesinde, tanıtım kartında ve SKORLAR ekranının tepesinde görünür. Oyun bitmeden menüye dönsen ya da duraklatsan da o ana kadarki skor kaydedilir. En iyi skor ve ulaşılan en yüksek dalga, menüdeki METRO MODU düğmesinde ve oyun sonu kartında görünür.

## Kampanya

Oyunun hedefi bellidir: Otto, Rosa'nın telsizle yönlendirmesiyle Rosacity binalarını sırayla temizler; her binada kök anahtarın bir parçası alınır. İlk bina **Rosacity Kulesi**dir; sonraki binaların adları üretilir ve her bina numarası hep aynı adı alır. Her bina 5 dalgadır; ilk tur 40 seviye. Oyun orada bitmez: Rosacity yeniden kurulur ve her turda zorlaşarak **sınırsız** devam eder.

- **Araba:** Otto her binaya arabayla gelir, girişte iner, araba gider. Bina bitince çıkıştaki araba onu alır ve yol akarak sıradaki binaya geçer; ekran kararmaz.
- **Brifing:** Araba gelirken ekranda yalnızca binanın adı, beş duraklı yol (dört dalga ve Komutan), bu binada **ilk kez** çıkan tehlikeler, varsa lanet ve rehine görevi durur. Rosa konuşurken araba bekler; ekrana dokunmak sonraki cümleye geçer, GEÇ hepsini atlar. Her dalganın düşmanları dalga başlığında yazar.
- **Rosa'nın telsizi:** Hikâye, Komutanın sözleri ve ilk oyundaki ipuçları tek kutuda, hep aynı yerde (çantanın üstünde) çıkar; dövüşü durdurmaz, dokunuşu engellemez. Metinler `story.js` bölümündedir. Her cümle kayıt başına bir kez söylenir, varış cümlesi her seferinde.
- **Bina notu:** Otto arabaya binince not kartı çıkar. Üç hedef vardır: can kaybetmemek, az hasar almak (60 + bina başına 25) ve 12'lik kombo. Üçü **S**, ikisi **A**, biri **B**, hiçbiri **C**. **S ve A bir yedek can kazandırır** (en fazla 3). En iyi not haritada binanın üstünde kalır; kredi vermez.
- **Tekrar dene:** Canlar bitince TEKRAR DENE, Otto'nun düştüğü binanın 1. dalgasından yeni oyun başlatır.
- **Dalgalar:** Bir dalganın düşmanları sabittir ve aynı anda en fazla 4-5'i sahadadır (binaya göre). Dalga açılınca ilk grup hemen iner, kalanlar 1,1 saniye arayla gelir. Hepsi indirilince "DALGA TEMİZ" yazar, 3 saniye sonra sıradaki dalga gelir. Dalga başlarken gerekirse can çantası ve cephane çıkar.
- **5. dalga:** Binanın çıkışına bir araba gelir; **Komutan ve 4-5 adamı** iner. Komutan adamlarını beklemeden binaya, Otto'nun üstüne yollar: ilki 3 saniye sonra, sonra 6 saniyede bir, aynı anda en çok ikisi. Arabanın başındakilerden biri uzaktan vurulursa hepsi birden gelir. Bu adamlar normal Ajandan %25 dayanıklı ve daha çabuktur. Komutan adamları ayaktayken onların arkasında durur ve ancak Otto ona dayanınca ya da adamları düşünce dövüşe girer. Kapının içinden vurulursa Otto'nun üstüne yürür. Hepsi indirilince **BİNA TEMİZ**: kredi ve bina notu. Otto arabaya yürüyünce biner ve sıradaki binaya gider.
- **Bina çökerse:** Aynı bina yeniden kurulur ve 1. dalgadan tekrar oynanır (içerideysen bir can gider).
- **Komutan üç evrede dövüşür** (can çubuğundaki çizgiler evreleri gösterir):
  - **Kılıç:** Vurmadan önce kılıcını kaldırır ve başında **!** çıkar. Bu sırada vurmak onu durdurmaz: geri çekil ya da arkasına geç. Boşa savurursa dengesi bozulur.
  - **Hücum:** Koşacağı yolu yerde kırmızı çizgiyle gösterir. Üstünden atla ya da kat değiştir. Koşusu bitince yorulur, duvara çarparsa sersemler. İlk savurmasını bir hamle izler.
  - **Telsiz:** En fazla iki kez, ikişer adam çağırır. Çağrı bitmeden tek vuruş onu keser.
  - Başında yıldızlar dönerken **açıktır**: vuruşlar 1,5 kat hasar verir.
- **Turlar:** 8. binanın Komutanı düşünce **ROSACITY ÇÖKTÜ!** yazar, kısa bir bitiş sahnesi hikâyeyi bağlar ve YENİ TURA BAŞLA ile oyun Kule'den 41. seviyeyle devam eder. Her yeni turda dalgalardaki düşman sayısı yaklaşık %35 artar, sahada aynı anda 1 düşman daha olabilir (en fazla +3), Ajanların canı %20 ve vuruşu %10 güçlenir, Komutan da güçlenir. Telsiz, lazer ve kasa Tur 2'den itibaren her binada vardır. Dalga başlıkları artmış sayıları, brifing tur etiketini gösterir.
- **İlerleme ve paylaşma:** Ulaştığın en yüksek seviye (ör. 18 ya da 63) kaydedilir ve menüde görünür. Oyun bitince sonuç ekranında ulaştığın seviye, en iyi seviyen ve skor yazar; **PAYLAŞ** düğmesi telefonun paylaşma menüsünü açar ("RosaBullets · SEVİYE 63 · TUR 2 · Metro İstasyonu · DALGA 3/5 · 12340 puan").
- **Kayıt:** Devam edince brifing açılmaz, dalga kaldığı andan sürer. Yalnızca araba binaya gelirken bırakılan oyun kapıdan başlar.
- **Telefonda kalıcı kayıt:** Oyunun sakladığı her şey (kayıtlar, krediler, ayarlar) uygulamanın kendi dosyasına da yazılır (`mobile/store.js`). Telefon web görünümünün belleğini silse ya da arka planda kapatsa bile açılışta bu dosyadan geri gelir.

Tasarım gerekçeleri için [OYUN_TASARIMI.md](OYUN_TASARIMI.md) dosyasına bak.

## Oyun mekanikleri

- **Kule:** Çatı, 10 ofis katı ve lobi. Her karo 40 can taşır ve 4 hasar aşamasından geçer. Çok hasar gören döşeme delinir, cam kırılır. Kırık camdan sokağa düşebilir, delikten alt kata inebilirsin. Hasarlı karolar zamanla kendini onarır.
- **Fizik:** Sabit 41 tik/sn simülasyon. Ağır cisimler (masalar, fırlatılan Ajanlar, yüksekten düşen karakterler) çarptıkları kişileri ezer, sert inişler zemini çatlatır.
- **Silahlar:** Sopa, katana, çelik boru, lamba direği (dayanıklılık), tabanca (8 mermi), fazör (6), pompalı (5) ve el bombası. Seri tüfek 10, bumerang 5 atışlıktır: mermi idareli kullanılır. Yenilen Ajanların silahı çoğunlukla kırılır; onda üçü yerde kalır ve içinde en çok 3 mermi olur. Antenleri kırınca çelik boru, sokak lambalarını kırınca lamba direği düşer.
- **Yalnızca cephanelikte olanlar:** Nunçaku çok hızlı ama kısa ve hafiftir. Mızrak en uzun yakın dövüş silahıdır, tek noktaya saplar. Balyoz yavaş kalkar, ağır vurur ve kalkanı 3 kat aşındırır. Bumerang giderken ve dönerken vurur; eline dönerse cephane harcamaz, duvara çarparsa kaybolur, havadayken yumrukla dövüşürsün. Seri Tüfek her basışta üç mermi atar.
- **Kaldır-fırlat:** Masa, sandalye, koltuk, saksı, çöp kutusu ve sersemlemiş olmayan Ajanlar kaldırılıp fırlatılır. Kaldırılan Ajan silahını düşürür.
- **Ajanlar:** Bekle → hedef seç → yürü / zıpla / in → saldır döngüsüyle çalışır. Silahsızken yakındaki silah ve eşyalara gider, sokaktaysa lobi kapılarından içeri girer.
- **Ajanlar Rosacity güvenliğidir:** Üniformalı, rozetli ve kemerlidirler; yüzleri görünür. Her tür başlığından ve renginden tanınır: normal Ajan lacivert üniforma ve kasket, Koşucu mor eşofman ve kırmızı bant, Silahlı haki üniforma, yelek ve kask, Kalkanlı lacivert kask ve vizör, İri kahverengi üniforma, yelek ve kırmızı bere, Nişancı yeşil kapüşon ve maske, Komutan beyaz subay üniforması, kırmızı kuşak ve subay şapkası. Rehineler sivildir: açık renk gömlek ve kot.
- **Saldırı uyarısı:** Her Ajan vurmadan ya da ateş etmeden önce durur, silahını geri çeker ve başında **!** çıkar (0,4 saniye). O anda vurup sendeletirsen saldırısı bozulur; geri çekilirsen boşa gider. Aynı anda en çok 2 Ajan saldırır, diğerleri çevrende sıra bekler. Drone ve nişancı bu sıraya girmez.
- **Basış hatırlama:** Otto bir hareketin ortasındayken basılan vurma ve zıplama 0,12 saniye akılda tutulur, hareket bitince yapılır.
- **Ajan türleri:** Normal Ajan, hızlı ve zayıf **Koşucu**, sürekli ateş eden **Silahlı**, sopalı **Kalkanlı Ajan**, kaldırılamayan, zor sendeleyen ve sert vuran **İri Ajan**. Hangilerinin geleceği dalga başlığında yazar. Her binanın 5. dalgasında beyaz üniformalı, katanalı **Komutan** çıkıştaki arabanın başında bekler; ekranın üstünde can barı görünür.
- **Kombo ödülleri:** Her 10 vuruşta kredi kazanılır, sırayla odak (+30), can (+10) ve dolu odak verilir. 10 kombodan sonra puanlar ×2, 25'ten sonra ×3, 50'den sonra ×4 olur. Hasar alınca kombo sıfırlanır.
- **Krediler:** Kredi azdır ve emekle gelir: sıradan Ajan kredi vermez; Koşucu, Silahlı, Kalkanlı ve drone 1, İri ve Nişancı 2, Komutan 15 verir. Dalga temizlemek 2, bina temizlemek 10 + 5 × bina numarası kredi verir. Kombo, gizli oda (8), kasa (20) ve rehine görevi (25) de kredi getirir. Tam bir kampanya yaklaşık 600-800 kredi eder.
- **Müzik:** Menü, lobi, ofis, çatı ve Komutan için ayrı parçalar vardır. Rosa Time sırasında müzik yavaşlar ve kalınlaşır.
- **Seviye:** 8 bina × 5 dalga = turda 40 seviye, turlar sınırsız. Ekranın sağ üstünde DALGA x/5 ve dalgada KALAN düşman sayısı görünür.
- **Rosa Time:** Vuruşlar odak barını doldurur. Bar dolunca YAVAŞ tuşu yanar. Basınca 3 saniye boyunca dünya 0,4 hızda, Otto 0,8 hızda akar: kalabalıktan kaçmak, mermilerden sıyrılmak ve rakipleri tek tek indirmek için kullanılır.
- **Yedek canlar:** Oyun yedek cansız başlar; en fazla 3 yedek can biriktirilir (üstteki üç kalp). Yedek can bina notu A ya da S olunca, Metro'da 5 dalgada bir ve YEDEK KOPYA yamasıyla gelir. HP bitince yedek can varsa Otto düştüğü yerde yeniden doğar, yakındaki Ajanları iter ve 2,5 saniye hasar almaz. Vurulunca 0,35 saniye hasar almazsın ve sersemleme kısa sürer: art arda vuruşlarla kilitlenmezsin.
- **Bomba:** Koşuya 1 bombayla başlarsın (en çok 9); başlangıçta mayın yoktur. Bomba düz ve uzun atılır, değdiği yerde patlar ve seni yakmaz. Cephane sandıkları +2 bomba verir ve elindeki silahın yarısını doldurur; ancak bomban 2'nin altına inince çıkar. Daha çok bomba için setler, güç paketi reklamı ve sandıklar vardır.
- **Şok bombası:** Yerden alınıp fırlatılır. Düştüğü yerde 3 saniye boyunca etrafını elektrikler, menzildeki Ajan ve drone'lara sürekli az hasar verir, seni çarpmaz.
- **Bomba bitince:** Bomban kalmadıysa ve haritada cephane sandığı yoksa 12 saniye içinde yere bir sandık düşer.
- **EMP:** Yerden alınıp fırlatılır. Hasar vermez ama çevresindeki drone'ları düşürür, kalkanları kırar ve Ajanları sersemletir.
- **Silahla yakın vuruş:** Elinde ateşli silah ya da bumerang varken Ajan dibindeyse A tuşu ateş etmek yerine dipçikle vurur, mermi harcanmaz.
- **Kalkanlı Ajan:** Önden gelen yumruk, mermi ve kılıcı kalkanıyla durdurur. Arkasından vur, bomba ya da EMP kullan, üstüne eşya fırlat. Kalkan kırılınca normal Ajan gibi kaldırılabilir.
- **Drone:** Kafa hizasında uçar, yanından ateş eder ve katlar arasından geçer. Yerden yumruk yetişmez: silah kullan, zıplayıp vur ya da EMP at.
- **Silah ustalığı:** Bir silahla indirdiğin her Ajan o silahın ustalığını artırır (8 / 25 / 60 / 120 / 220 öldürme, en çok 5 yıldız). Her yıldız +%4 hasar ve +%10 cephane verir, evrim +%5 hasar ekler. 3. yıldızda silah evrim geçirir: Demir Yumruk (ağır yumruk), Şok Sopası (uzun sersemletme), Çift Tabanca (çift mermi), Veri Katanası (kalkan deler), Saçma-X (geniş atış), Fazör-X (delip geçer), Kasırga (nunçaku: odak iki kat dolar), Çift Uç (mızrak: arkayı da vurur), İkiz Bumerang (havada iki tane), Deprem (balyoz: ileri dalga), Seri-X (beşli atış). Ustalık cihazda saklanır.
- **Renkler (mağazanın 3. sekmesi):** Mermi rengi (pembe ve gül ücretsiz; tozlu gül, altın, kod yeşili, buz, mor, gökkuşağı) ve silah kaplamaları (krom, karbon, rosa, neon, altın) kredilerle alınır. Düşman mermileri sarı kalır, karışmaz.
- **Kod yamaları:** Her binanın 3. dalgası başlarken oyun durur ve üç yükseltmeden birini seçersin: Tam Onarım, Güç Yaması, Geniş Şarjör, Bomba Çantası ve diğerleri. Yamalar küçük adımlardır (ör. +%6 hasar, +%15 cephane, +1 bomba).
- **Rehineler:** Ara sıra bağlı bir rehine belirir. S ile ya da vurarak çözersin: puan ve kredi kazanırsın, eksik olana göre cephane sandığı, can çantası, EMP ya da silah bırakır.
- **Binalar:** Kampanya sırası: Rosacity Kulesi, Rosacity Plaza, Veri Merkezi, Şantiye, Metro İstasyonu, Otopark, Fabrika, Hastane.
- **Fabrika:** Her katta yürüyen bantlar vardır. Üstünde duran her şeyi (Otto, Ajanlar, variller) bandın yönüne taşır; karşı yöne yürümek yavaşlar. Preslerin çoğu bantların ucundadır. Pres tavandan iner: önce titrer ve kırmızı lamba yanıp söner, sonra hızla basar, kısa süre aşağıda kalır ve kalkar. Altında kalan Ajan ölür, Komutan canının dörtte birini kaybeder, Otto 24 hasar alır ve yana itilir. Ajanları bantla prese taşıtabilirsin. Zaman durdurma bantları ve presleri de durdurur.
- **Otopark:** Katlar zikzak rampalarla bağlıdır, rampanın alt ucuna yürüyen yukarı çıkar. Üst kattaki rampa ağzında bariyer vardır; oradan yürüyen alttaki rampaya düşer. Park halindeki arabalara vurunca alarm çalar, dörtlüler yanar. Yeterince hasar alan araba patlar ve çevresindeki herkesi (Otto dahil) yakar; patlama yandaki arabaları da tetikleyebilir. Zemin katta ve sokakta trafik vardır: korna çalar, "ARABA GELİYOR" uyarısı çıkar, sonra bir araba geçer. Otto 20 hasar alır, Ajanlar 14.
- **Asansörler:** Her binada bir (Sunucu Merkezi'nde iki) asansör boşluğu vardır. Kabin lobiyle en üst kat arasında gidip gelir, her katta kısa bir süre durur ve "ding" sesi çıkarır. Kabine binen herkes taşınır: hızlıca kat atlamak ya da kaçmak için kullanılır. Kabin başka kattayken boşluk açıktır, kenarında sarı-siyah şerit görünür; içine yürüyen aşağı düşer. İnen kabin boşlukta duranları kenara savurur: Otto 18, Ajanlar 12 hasar alır.
- **Gizli odalar:** Her binada 1-2 katın ucunda çatlak bir ara duvar vardır, arkası karanlıktır. Yumruk, kılıç ve mermi bu duvarı kırmaz; bomba, mayın ya da el bombası açar. İçeride bir güç çipi (zaman durdurma ya da temizleme) ile güçlü bir silah ya da başka bir ödül bulunur. Oda açılınca +150 puan ve ◆15 kazanılır. Ajanlar kapalı odadaki eşyaları görmez.
- **Lazer kapıları:** 3. binadan itibaren her binada 2-3 lazer vardır. Tavandan zemine kırmızı bir ışın açılıp kapanır, yanmadan önce titrer. Yanarken içinden geçen yanar (Ajanlar da). EMP bir süre söndürür, zaman durdurma kapatır.
- **Metro trenleri:** Metro İstasyonu'nda iki ray katı vardır, girişlerdeki sinyal lambaları yeşil yanar. Birkaç saniyede bir anons çalar, lambalar kırmızı yanıp söner, trenin geleceği yönden far ışığı büyür ve ekranda "TREN GELİYOR" yazar. Yaklaşık 3 saniye sonra 3 vagonluk tren binayı boydan boya geçer. O katta kalan herkes çarpılıp savrulur: Otto 34 hasar alır, Ajanlar ve drone'lar ölür, Komutan canının üçte birini kaybeder. Kurtulmak için zıplayıp üst kata çık ya da alt kata in. Ajanları raylara çekip trene çarptırabilirsin. Zaman durdurma treni de dondurur.
- **Bina sağlamlığı:** Hasar gören döşeme ve dış duvarlar binanın sağlamlığını düşürür; %90'ın altında ekranın üstünde **BİNA %** çubuğu çıkar. Bina yıprandıkça ara sıra sarı **tamir kiti** belirir: S ile alınınca bulunduğun yerin iki kat altı ve üstü anında onarılır. Sağlamlık %70'in altına düşerse **bina çöker**: 20 saniyelik geri sayım başlar, artçı sarsıntılar katları kırar, binalar kendini onaramaz. Süre bitince sokaktaysan +300 puanla kurtulursun, binanın içindeysen bir can gider. Her iki durumda da sıradaki binaya geçilir. Tamir kiti çöküşü durdurabilir ya da süreyi 8 saniye uzatır.
- **Çanta (alttaki hotbar):** Bomba, mayın, EMP, şok bombası, zaman durdurma ve dalga temizleme yuvaları. Yuvaya dokununca kullanılır. Dolu yuvaya yenisi girmez, yerde kalır.
- **Otomatik toplama:** Silah, bomba, mayın kutusu, can ve tamir kiti üstünden geçince alınır. Silah ancak elin boşsa, aynı silahın mermisi eksikse, daha güçlüyse ya da elindekinin mermisi bittiyse değiştirilir. Can çantaları yumrukla kırılmaz.
- **Mayın:** Yerdeyken yere konur, kısa sürede kurulur, üstüne Ajan gelince patlar.
- **Zaman durdurma:** 6 saniye boyunca düşmanlar, mermileri ve drone'lar donar; sen hareket edebilirsin.
- **Dalga temizleme:** Ekrandaki Ajanları ve drone'ları indirir, Komutan canının üçte birini kaybeder.
- **Güç kazanma:** Her binanın 3. dalgasında zaman durdurma, 5. dalgasında temizleme verilir. Duraklatma ekranındaki reklam da bir **güç paketi** verir.
- **Başlangıç binası:** Yeni koşuda ulaştığın herhangi bir binadan başlayabilirsin; ulaşmadığın binalar kilitlidir. Binalar hep sırayla gelir.
- **Taktik harita:** Sağ üstteki harita tuşu (ya da M) oyunu durdurur, tuşlar kapanır. Ekranı sürükleyip etrafa bakabilir, köşedeki mini haritada düşmanları ve eşyaları görebilirsin.
- **Tehlikeler sırayla açılır:** 1. bina sade başlar. Telsiz alarmı 2. binada, lazerler 3. binada, çelik kasa 4. binada başlar. Nişancı, lanet ve rehine görevi yalnızca brifingde yazan bina ve dalgalarda çıkar.
- **Kayıt:** Koşu kaydı bina sayısını, gizli odaların ve kasanın yerini (açık mı, içinde ne kaldı), laneti, eldeki anahtar kartı, çatıdaki nişancıyı ve süren rehine görevini (kalan süre ve kurtarılan sayısı) da saklar. Taşınmakta olan rehine kayıttan sonra yeniden bağlı olarak bulunur.
- **Set bonusları:** Aynı türden 3 şey toplayınca koşu boyunca kalıcı bonus açılır. **BOMBACI** (3 cephane/bomba/mayın): +1 bomba kapasitesi, +1 bomba. **SİLAHŞÖR** (3 farklı silah): +%10 hasar. **HAYATTA KALAN** (3 ilk yardım/tamir kiti): çok yavaş iyileşme (5 saniyede 1). **ZAMAN BÜKÜCÜ** (3 güç çipi): zaman durdurma 7 saniye, odak ×1.2. İlerleme Otto'nun üstünde "BOMBACI 2/3" gibi görünür; tamamlanan setler HUD'un altında rozet olur.
- **Lanetli binalar:** Lanetler sabittir ve brifingde yazar: Otopark **KARANLIK** (yalnız Otto'nun çevresi aydınlık), Hastane **İLAÇSIZ** (ilk yardım çıkmaz, can istasyonları çalışır). Lanetli binada kazanılan kredi ×1.5.
- **Çelik kasa:** Her binada gizli odalardan biri çelik kapılı kasadır; bomba açmaz. Ajanlardan biri **anahtar kart** düşürür (en geç 6. öldürmede). Kartla kapıya yürüyünce kasa açılır: iki güç çipi, güçlü bir silah, cephane, +20 kredi ve +400 puan.
- **Hastane haritası:** Koğuşlar, yataklar, monitörler. Duvarlardaki **can istasyonları** üstüne gelince +30 can verir; her biri 3 kez kullanılır, kullanımlar arasında 20 saniye dolması gerekir. **Sedyeler** kaldırılıp fırlatılabilir.
- **Telsiz alarmı:** 2. binadan itibaren seni gören bir Ajan bazen telsizle yardım çağırır; başının üstünde telsiz ve dolan bir çubuk çıkar (3 saniye). Çağrı bitmeden onu indirirsen telsiz kesilir (+50 puan). Çağrı tamamlanırsa alarm çalar ve dalganın sıradaki düşmanı hemen gelir, aynı anda bir kişi fazla olur. Alarm yeni düşman eklemez, dalgadakileri öne çeker. Alarmdan sonra 25 saniye yeni çağrı olmaz.
- **Keskin nişancı:** Yalnızca brifingde yazan dalgalarda (5. binadan itibaren) bir çatıya yerleşir. Seni görünce kırmızı lazerle 2,6 saniye nişan alır, sonra ateş eder (15 hasar). Duvar ya da kat arkasına geçip görüş hattını kesersen nişanı bozulur. Dalga bitmesi için onun da indirilmesi gerekir.
- **Rehine kurtarma görevi:** Şantiye (3. dalga), Fabrika (2. dalga) ve Hastane'de (3. dalga) çıkar. Binada bağlı 3 rehine var, 2 dakika içinde hepsini çatıdaki helipada taşımalısın. Çözdüğün rehine omzuna alınır. Üçü de kurtarılınca kurtarma helikopteri gelir: +1000 puan, +25 kredi ve cephane. Süre biterse yalnızca ödül kaçar.
- **HP:** Üstteki HP barı canını gösterir. Hasar alınca ekran kenarı kırmızı yanar. Hasar almış Ajanların başının üstünde can barı belirir.

Tüm grafikler kodla çizilir, tüm sesler ve müzik Web Audio ile sentezlenir. Hiçbir dış oyundan görsel, ses ya da harita kullanılmamıştır.

## Reklamlı ödüller

Reklamlar yalnızca iOS ve Android uygulamasında gösterilir (Google AdMob). İki tür vardır: oyuncunun isteyerek izlediği ödüllü reklam ve koşular arasındaki geçiş reklamı. Tarayıcıda reklam yoktur; test için sayfa `?fakeads` ile açılırsa sahte bir reklam oynar.

- **Son şans:** Son can gidince 8 saniyelik bir ekran çıkar; reklam izlenirse 1 canla kaldığı yerden devam edilir. Her koşuda bir kez.
- **2 kat kredi:** Oyun sonu ekranında, o koşuda kazanılan krediler bir kez ikiye katlanır.
- **Güç paketi:** Duraklatma ekranında, her binada bir kez: +2 bomba, 1 zaman durdurma, 1 dalga temizleme.
- **Ücretsiz kredi:** Mağazada reklam başına ◆40, günde en çok 5 kez.
- **Silah kirala:** Cephanelikte Sopa, Nunçaku, Tabanca, Mızrak ve Katana kartlarında reklam başına 1 el. Kiralık silahı bitmiş oyuncuya oyun sonu ekranında "sonraki oyuna TABANCA ile başla" teklifi çıkar.
- **Geçiş reklamı (ödülsüz):** Yalnızca oyun sonu ekranından çıkarken. İlk 3 koşuda hiç çıkmaz; başka bir reklamın üstünden en az 4 dakika geçmelidir. Koşu bitince yüklenir, oyun sırasında bellek kullanmaz. Sınırlar `FULL_FREE` ve `FULL_GAP` sabitleridir.
- **Gizlilik:** Ayarlar'da GİZLİLİK düğmesi politika sayfasını açar. Avrupa'da onay gerekiyorsa REKLAM İZİNLERİ düğmesi de görünür. iPhone'da reklamlardan önce App Tracking Transparency izni sorulur.

Gizlilik politikası `docs/privacy.html` dosyasındadır. Yayın adresi: https://mifarosa.github.io/rosabullets/privacy.html. Bu adres, depoda Settings → Pages → Source: *Deploy from a branch*, Branch: `main`, klasör `/docs` seçilince çalışır.

### AdMob kurulumu (gerçek reklamlar için)

Kimlik girilmeden yapılan derlemeler Google'ın **test reklamlarını** gösterir; bunlar para kazandırmaz ama her şeyin çalıştığını gösterir.

1. https://admob.google.com adresinde hesap aç ve ödeme bilgilerini gir.
2. **Uygulamalar → Uygulama ekle:** iOS için bir tane (App Store'daki RosaBullets) ve Android için bir tane ekle. Her birinin **Uygulama kimliği** `ca-app-pub-…~…` biçimindedir.
3. Her uygulamada **Reklam birimleri** altında bir *Ödüllü*, bir *Geçiş reklamı* birimi oluştur. **Reklam birimi kimliği** `ca-app-pub-…/…` biçimindedir. Ödül miktarını 1 bırakabilirsin; ödülü oyun kendisi belirler.
4. **Gizlilik ve mesajlaşma:** bir *GDPR (Avrupa) mesajı* ve bir *IDFA açıklama mesajı* oluşturup yayınla. Gizlilik politikası adresi olarak yukarıdaki adresi ver.
5. GitHub'da depo → **Settings → Secrets and variables → Actions → Variables** altına şu değişkenleri ekle. Bunlar gizli bilgi değildir, uygulamanın içinde zaten görünürler:
   - `ADMOB_IOS_APP_ID`
   - `ADMOB_IOS_REWARDED_ID`
   - `ADMOB_IOS_FULL_ID`
   - `ADMOB_ANDROID_APP_ID`
   - `ADMOB_ANDROID_REWARDED_ID`
   - `ADMOB_ANDROID_FULL_ID`
6. Uygulamanın App Store sayfasındaki geliştirici web sitesinin kök dizinine bir `app-ads.txt` dosyası koy (AdMob bu dosyanın satırını verir). Örnek adres: `https://mifarosa.com/app-ads.txt`.
7. **App Store Connect → App Privacy:** gizlilik politikası adresini gir. Veri türleri olarak *Identifiers → Device ID*, *Usage Data → Advertising Data* ve *Diagnostics* seç; her biri *Third-Party Advertising* amacıyla ve *Used for tracking* olarak işaretlenir.

iOS kimlikleri `mobile/app.json` içindedir; Android hâlâ test reklamı gösterir. Yukarıdaki değişkenler girilirse `mobile/scripts/ads-config.js` derlemede onları kullanır.

## iOS uygulaması ve TestFlight

`mobile/` klasörü oyunu bir Expo (React Native) uygulamasına sarar. Oyun uygulamanın içine gömülüdür, internet gerektirmez. iOS derlemesi Expo'nun bulut sunucularında (EAS Build) yapılır, Mac gerekmez.

Gerekenler: Apple Developer Program üyeliği, ücretsiz bir [Expo](https://expo.dev) hesabı, Node.js.

```bash
cd mobile
npm install
npx eas-cli@latest login          # Expo hesabı
npx eas-cli@latest init           # projeyi Expo hesabına bağlar (app.json'a projectId yazar)
npx eas-cli@latest build --platform ios --profile production --auto-submit
```

`build` komutu ilk seferde Apple hesabıyla giriş ister. Sertifika, provisioning profile ve bundle ID'yi kendisi oluşturur. `--auto-submit` derleme bitince uygulamayı App Store Connect'e yükler. Ardından App Store Connect → TestFlight bölümünden test kullanıcılarını ekleyin ve iPhone'a TestFlight uygulamasını kurun.

### App Store sayfası

`magaza/listing.js` mağazadaki her şeyi tutar: ad, açıklama, anahtar kelimeler, kategori, yaş sınırı cevapları (Türkçe ve İngilizce). Görseller oyunun gerçek ekranından üretilir.

```bash
node reklam/page.js && node reklam/store.js
```

```bash
node magaza/push.js
```

İkinci komut sayfayı App Store Connect'e taslak olarak yazar; tekrar çalıştırmak güvenlidir, uygulamayı incelemeye göndermez. Ortamda `ASC_ISSUER_ID`, `ASC_KEY_ID` ve `ASC_PRIVATE_KEY` tanımlı olmalıdır; anahtar depoya konmaz.

### Android APK (GitHub'dan)

`.github/workflows/android.yml`, `main` dalına `index.html` ya da `mobile/` değiştiğinde GitHub'ın Linux makinesinde Android APK'sı derler. Expo hesabı ya da Play Console gerekmez. **Actions → Android APK →** son çalışma **→ Artifacts → RosaBullets-android** ile indirilen zip'in içindeki APK telefona kopyalanıp kurulur (telefonda "bilinmeyen kaynaklardan yükleme" izni istenir). APK test anahtarıyla imzalıdır: dağıtmak için değil, denemek içindir. Play Store için ayrı bir yükleme anahtarı ve AAB derlemesi gerekir.

### GitHub'dan otomatik TestFlight

`.github/workflows/testflight.yml`, `main` dalına `index.html` ya da `mobile/` değiştiğinde GitHub'ın Mac makinesinde iOS build'i alır ve TestFlight'a yükler. Build GitHub'da yapıldığı için (`eas build --local`) Expo'nun bulut build hakkından düşmez. Public depoda GitHub Actions dakikaları ücretsizdir. GitHub'da **Actions → TestFlight → Run workflow** ile elle de başlatılabilir.

Bir kez yapılacak ayarlar (depoda **Settings → Secrets and variables → Actions**):

1. **Secret** `EXPO_TOKEN`: expo.dev → Account settings → Access tokens bölümünden oluşturulan anahtar.
2. **Variable** `ASC_APP_ID`: App Store Connect → uygulama → App Information → **Apple ID** (sayı).

İmza sertifikaları ve App Store Connect anahtarı, daha önce alınmış bir EAS build'inde Expo hesabına kaydedilmiş olanlardır. İş akışı bunları kullanır.

`index.html` değiştiğinde uygulamaya almak için:

```bash
cd mobile && npm run sync-game
```
