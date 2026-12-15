# RosaBullets

Matrisk evreninde geçen, 2000'lerin Flash beat 'em up oyunlarından ilham alan, tarayıcıda çalışan 2D piksel-art beat 'em up.

Tek dosya: `index.html` (HTML5 Canvas + Vanilla ES6 + Web Audio API). Harici görsel veya ses dosyası yoktur.

## Oynamak için
`index.html` dosyasını bir tarayıcıda açın.

**Telefonda:** Sayfayı açıp telefonu yatay çevirin. Ekranda dokunmatik kontroller belirir: solda yön pedi, sağda **A** (vur), **S** (al) ve **BT** (Bullet-Time). Tarayıcı menüsündeki "Ana ekrana ekle" ile uygulama gibi açılabilir.

## Klavye kontrolleri

| Tuş | İşlev |
|---|---|
| ← → | Hareket / yön |
| ↑ | Zıpla · merdivende üst kata çık |
| ↓ | Merdivende / ızgara zeminde alt kata in |
| A | Saldırı · ateş · fırlat (silahsız: 3'lü kombo) |
| S | Silah / eşya al · bırak |
| Space | Bullet-Time (odak barı dolunca) |
| ESC / P | Duraklat |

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

`index.html` değiştiğinde uygulamaya almak için:

```bash
cd mobile && npm run sync-game
```
