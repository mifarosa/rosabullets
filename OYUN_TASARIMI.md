# RosaBullets: Oyun tasarımı

Bu belge oyunun neden böyle kurulduğunu anlatır. Kurallar ve sayılar README'dedir; burada gerekçeler var.

## 1. Oyuncu bu oyunu neden oynar?

**Tek cümle:** Neox, Matrisk'in sekiz binasını tek tek temizleyip sistemi çökertir. Her bina bir bölüm, her bölüm beş dalga.

Oyuncu üç şey için oynar:

1. **Net bir hedef.** Ekranda hep "SEVİYE 12/40" yazar. Nerede olduğunu, ne kadar kaldığını bilir. 40/40 görmek oyunun bitişidir.
2. **Kısa, temiz zaferler.** Bir dalga 30-60 saniye sürer. Her dalga sonunda "DALGA TEMİZ", her bina sonunda "BİNA TEMİZ" ve bir can. Oyuncu kısa aralıklarla ödül alır.
3. **Gösterilebilir ilerleme.** En iyi seviye kaydedilir. Oyun bitince PAYLAŞ düğmesi "RosaBullets · SEVİYE 18/40" yazısını arkadaşına gönderir. "Ben 18'e geldim, sen?" karşılaştırması oyunun kendi reklamıdır.

## 2. Önceki sürümde ne yanlıştı?

| Şikâyet | Sebep | Çözüm |
|---|---|---|
| Oyun çok hızlanıyor | Her 10 öldürmede seviye atlıyordu, seviye arttıkça Ajanlar sıklaşıyordu. Hızlı oynayan kendini cezalandırıyordu. | Seviye öldürmeyle değil dalgayla ilerler. Bir dalganın düşman sayısı sabittir. |
| Yedek çok geliyor | Telsiz alarmı 2-3 ekstra Ajan ekliyordu. | Alarm yeni düşman eklemez; dalgadaki sıradaki düşmanı hemen getirir. |
| Çok adam geliyor | Sahada sınırsız Ajan birikebiliyordu. | Aynı anda en fazla 2 (1. bina) ile 4 (son binalar) düşman sahadadır. |
| Çok stun yiyip kalıyorum | Art arda vuruşlar sersemlemeyi sürekli yeniliyordu. | Vurulunca 0,6 saniye dokunulmazlık; sersemleme en fazla 6 kare (~0,15 sn). |
| Uzaktan vuran sinir ediyor | Nişancı 3. seviyeden sonra her yerde, sık ve sert vuruyordu. | Nişancı yalnızca brifingde yazan 6 dalgada çıkar. Nişan 2,6 sn, hasar 15. |
| Para çok kolay | Her Ajan kredi veriyordu, ödüller yüksekti. | Sıradan Ajan 0 kredi. Hız fiyatları ◆600 / ◆1500. Tam kampanya ~600-800 kredi. |
| Bölüm geçişleri saçma | Komutan rastgele bir anda geliyordu, harita sırası belirsizdi, lanet ve görev zar atıyordu. | Sabit sıra, sabit dalgalar, her binadan önce brifing. |
| "AI kafasına göre yapmış" hissi | Hiçbir şey önceden bilinmiyordu. | Bütün içerik tek tabloda (ROSTER). Oyuncu her şeyi brifingde görür. |

## 3. İlke: zorlamadan heyecan

- **Belirsizlik değil, bilgi.** Oyuncu ne geleceğini bilir, nasıl karşılayacağını planlar. Heyecan sürprizden değil, bilinen tehdidin üstesinden gelmekten doğar.
- **Az ama anlamlı düşman.** Aynı anda 2-4 düşman, her biri farklı davranır (koşucu hızlı, kalkanlı arkadan vurulur, iri ağır vurur, drone havada). Kalabalık değil, çeşitlilik.
- **Yenilgi pahalı değil.** 3 can, her bina sonunda +1 can (en fazla 5). Bina çökerse yalnızca o bina baştan başlar. Kayıttan devam edince aynı dalgadan dönülür.
- **Ritim.** Dalga (çatışma) → 3 sn mola + malzeme → sonraki dalga. Her binanın 3. dalgasında kod yaması seçimi, 5. dalgasında Komutan helikopterle iner. Bu tepe noktası her binada aynı yerde, oyuncu onu bekler.

## 4. Kampanya: 8 bina × 5 dalga = 40 seviye

Harfler: A Ajan, R Koşucu, G Silahlı, S Kalkanlı, B İri, D Drone, N Nişancı, K Komutan.

| # | Bina | 1 | 2 | 3 | 4 | 5 | Aynı anda | Özel |
|---|---|---|---|---|---|---|---|---|
| 1 | Matrisk Kulesi | 3A | 4A 1R | 4A 2R | 3A 2R 1G | K 2A | 2 | Öğretici, tehlike yok |
| 2 | Matrisk Plaza | 4A 1G | 3A 2R 1G | 3A 2G 1D | 4A 2R 2G | K 2R | 3 | Telsiz alarmı başlar |
| 3 | Veri Merkezi | 4A 1S | 3A 2G 1S | 3R 2S 1D | 4A 2G 2S | K 1S 1G | 3 | Lazerler başlar |
| 4 | Şantiye | 4A 1B | 3R 2G 1B | 3A 2S 1B 1D | 3A 2G 2B | K 1B 2A | 3 | Kasa; rehine görevi (3. dalga) |
| 5 | Metro İstasyonu | 5A 1N | 3R 2G 1S | 3A 2B 1N | 3A 2G 2S 1D | K 2G | 4 | İlk nişancı; trenler |
| 6 | Otopark | 4A 2R 1G | 3G 2S 1N | 3A 2B 2D | 4R 2G 2S | K 1B 1S | 4 | Lanet: KARANLIK |
| 7 | Fabrika | 4A 2G 1B | 3R 2S 1N 1D | 3A 2B 2G | 4A 2S 2G 1N | K 2B | 4 | Bantlar, presler; rehine görevi (2. dalga) |
| 8 | Hastane | 4A 2G 2S | 3R 2B 1N 1D | 4A 2G 2S 1D | 3B 3G 2S | K 2G 1B | 4 | Lanet: İLAÇSIZ; rehine görevi (3. dalga) |

Bir dalga 3-9 düşmandır. Tam kampanya 237 düşman, 8 Komutan.

### Her dalganın başında (sabit)
- Can %80'in altındaysa ilk yardım çantası.
- Bomba 4'ten azsa cephane sandığı.
- 2. ve 4. dalgada binaya göre bir silah.
- 3. dalgada kod yaması seçimi ve zaman durdurma; 5. dalgada temizleme gücü.

## 5. Ekonomi

Kredi (◆) kalıcıdır, mağazada harcanır (kıyafet, başlangıç silahı, Neox hızı).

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

Hedef: ilk tam kampanya ~600-800 kredi. Bu ORTA hızı alır ama HIZLI'yı ve pahalı silahları almaz; onlar ikinci ve üçüncü oyunun hedefidir.

## 6. İlerleme ve paylaşma

- **En iyi seviye** (ör. 18/40) cihazda saklanır, ana menüde "EN İYİ: SEVİYE 18/40" görünür.
- Yeni koşu, ulaşılan herhangi bir binadan başlayabilir. Bu sayede 6. binaya gelen oyuncu her seferinde Kule'den başlamak zorunda kalmaz. Ama 40/40 ancak o koşuda o binaya ulaşarak görülür.
- Sonuç ekranı: ulaşılan seviye, bina, dalga, skor, en iyi seviye ve PAYLAŞ. Telefonda paylaşma menüsü açılır; tarayıcıda panoya kopyalanır.
- Kazanınca: "MATRİSK ÇÖKTÜ!" ekranı ve 40/40.

## 7. Bilinçli olarak yapılmayanlar

- **Zorluk ayarı yok:** Herkes aynı 40 seviyeyi oynar; paylaşılan sayı herkes için aynı anlama gelir.
- **Rastgele lanet, rastgele görev yok:** Hepsi sabit binalarda, brifingde yazar.
- **Sonsuz mod yok:** Oyunun bir sonu var. Sonsuz mod istenirse ayrı bir mod olarak eklenir, kampanyanın sayısını bozmaz.
- **Günlük meydan okuma yok (şimdilik):** Kampanya oturduktan sonra, aynı tabloyla "günün binası" olarak eklenebilir.
