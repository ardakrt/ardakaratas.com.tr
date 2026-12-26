# Arda Karataş

[ardakaratas.com.tr](https://ardakaratas.com.tr/) ana sayfası bu projeden derlenir. `public/test` ve `public/test2` kendi dosyalarıyla çalışan ayrı önizlemelerdir.

## Yerel önizleme

Node.js 22 ile proje klasöründe `npm ci` ve `npm run dev` çalıştırın. Terminaldeki yerel adresi açın. Tür kontrolü için `npx tsc --noEmit`, üretim derlemesi için `npm run build` kullanın. Derlenen dosyalar `dist/` altına gelir.

## Düzenleme

- İsim, giriş yazısı, sosyal adresler ve projeler `data/portfolio.ts` dosyasındadır.
- Düzen ve etkileşimler `App.tsx` ve `style.css` içindedir. Tema ve dil tercihleri `user_lang` ve `user_theme` anahtarlarında saklanır.
- Proje başlığına basmak açıklamayı açar. Ayrıntıların doğrudan bağlantıları `#linkten`, `#authly`, `#strmly` ve `#fiyatver` şeklindedir. Sağ taraftaki bağlantılar ürünün veya GitHub deposunun sayfasını açar.
- Ctrl+K ve ⌘+K hızlı komutları açar. Fareyle bir projenin üstüne gelmek veya klavyeyle odaklanmak masadaki ekranı günceller.
- Masayı sürükleyin veya yön tuşlarıyla çevirin. Fare tekerleği ve +/− ile yaklaşın. Çift tıklama veya Home ile sıfırlayın.
- `components/Desk.tsx` 3D görünümü yükler. WebGL kullanılamıyorsa sabit görünüm kalır. Ana monitör Linkten'in sessiz yerel kaydını oynatır. Kayıt, hareketi azaltma tercihi etkinse duraklatılmış olarak başlar.
- Manrope yazı tipi ve GitHub profil resmi yerel dosyalardan yüklenir. Avatarı değiştirmek için `public/avatar.jpg`, FiyatVer simgesi için `public/projects/fiyatver.svg` dosyasını düzenleyin. Bağımlılıkların lisansları `public/licenses.txt` dosyasındadır.

## Monitörler ve paylaşım kartı

Sol monitör `public/portfolio-{tr,en}-{dark,light}.png` dosyalarından dile ve temaya uygun olanını gösterir. Bunlar sitenin 16:9 oranında alınmış sabit görüntüleridir. İçerik yenilendiğinde bu dört görünümü ve `desk-*.png` yedek görünümlerini güncelleyin. Sağ monitör yerel Linkten videosunu oynatır.

Paylaşım kartı `public/arda-masa-v2.png` dosyasını kullanır. Görseli yenilerken hem Open Graph hem Twitter etiketlerindeki adresi güncelleyin.
