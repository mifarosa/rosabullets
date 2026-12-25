# Reklam araçları

Instagram, YouTube ve LinkedIn videolarını ve görsellerini oyunun kendisinden üretir: çekim yoktur, sahneler gerçek oyunla kare kare çizilir, sesi de oyunun kodu üretir. Videolar depoda tutulmaz; aşağıdaki komutlarla yeniden çıkar.

Gerekenler: Node, `playwright` (Chromium ile) ve `ffmpeg`.

```bash
npm install --no-save playwright && npx playwright install chromium
```

```bash
node reklam/page.js
```

Önce bu çalışır: `index.html` dosyasından `ad_index.html` sayfasını kurar. Oyun değişince yeniden çalıştırılır.

```bash
node reklam/render.js reel full tr
```

- Video adları: `reel`, `story`, `youtube`, `linkedin`. Dil: `tr` ya da `en`. Sonuç `reklam/out/` klasörüne yazılır.
- `full` yerine `sheet` yazılırsa video yerine her sahneden bir kare içeren özet resim çıkar (`reklam/sheets/`); `audio` yalnızca sesi yeniler.

```bash
node reklam/still.js tr
```

Bu komut post ve kapak görsellerini üretir. App Store ekran görüntüleri için `node reklam/store.js` kullanılır (`reklam/out/store/`).

| Dosya | Ne yapar |
|---|---|
| `stage.js` | Oyunda sahneyi kurar ve oynatır |
| `scenes.js` | Sahneler |
| `compose.js` | Yazılar, kadraj, ses |
| `videos.js`, `stills.js` | Videoların ve görsellerin sırası |
| `lang.js` | İngilizce metinler |
| `paylasim_metinleri.md`, `captions_en.md` | Paylaşım metinleri |

Yazı tipi Jersey 10'dur (SIL Open Font License, `fonts/LICENSE`).
