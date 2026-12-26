<p align="center">
  <a href="https://ardakaratas.com.tr/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/desk-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="public/desk-light.png">
      <img src="public/desk-dark.png" width="520" alt="Arda Karataş’ın çalışma masası. Sol monitörde portfolyo, ana monitörde Linkten açık.">
    </picture>
  </a>
</p>

<h1 align="center"><a href="https://ardakaratas.com.tr/">ardakaratas.com.tr</a></h1>

<p align="center">Kendi kullanacağım uygulamaları yazıyorum. Belki senin de işine yarar.</p>

<p align="center">
  <a href="https://ardakaratas.com.tr/#linkten">Linkten</a> &nbsp;·&nbsp;
  <a href="https://ardakaratas.com.tr/#authly">Authly</a> &nbsp;·&nbsp;
  <a href="https://ardakaratas.com.tr/#strmly">Strmly Player</a> &nbsp;·&nbsp;
  <a href="https://ardakaratas.com.tr/#fiyatver">FiyatVer</a>
</p>

## Masamı siteye nasıl taşıdım?

Masamın iki fotoğrafından yola çıkıp monitörleri, klavyeyi ve fareyi Three.js ile modelledim. Sol monitöre biraz yaklaşırsan bu siteyi, onun içinde de aynı masayı görebilirsin.

[Sitede](https://ardakaratas.com.tr/) bir projenin üzerine gel ya da <kbd>Tab</kbd> ile adına odaklan. Ana monitörde Linkten için sessiz bir ekran kaydı, diğer projeler için birer ekran görüntüsü belirir.

Masaya vuran ışık için [monitördeki görüntüyü](components/deskScene.ts) 42 × 24 piksele küçültüp renk ve parlaklık değerlerini okuyorum. Böylece video ilerledikçe masanın ışığı da değişiyor.

Masayı sürükleyerek döndürebilir, fare tekerleğiyle yakınlaşabilirsin. Çift tıklayınca masa ilk konumuna döner.

<details>
<summary>Klavye kısayolları</summary>

| İşlem | Kısayol |
| --- | --- |
| Hızlı komutları aç veya kapat | <kbd>Ctrl</kbd> + <kbd>K</kbd> veya <kbd>⌘</kbd> + <kbd>K</kbd> |
| Masayı döndür | Yön tuşları |
| Yakınlaştır veya uzaklaştır | <kbd>+</kbd> veya <kbd>−</kbd> |
| İlk açıya dön | <kbd>Home</kbd> |

Masa kontrolleri için önce <kbd>Tab</kbd> ile masaya odaklan.

</details>

## Yerelde çalıştırma

Siteyi React ve TypeScript ile yazdım. Vite ile yerelde çalıştırmak için Node.js 22 ve npm yeterli.

```sh
git clone https://github.com/ardakrt/ardakaratas.com.tr.git
cd ardakaratas.com.tr
npm ci
npm run dev
```

Vite varsayılan olarak [127.0.0.1:3000](http://127.0.0.1:3000/) adresinde çalışır. Port doluysa terminaldeki adresi kullan.

```sh
npx tsc --noEmit   # TypeScript kontrolü
npm run build      # Üretim dosyalarını dist/ altına yaz
npm run preview    # Derlenen siteyi yerelde aç
```

## Proje yapısı

| Dosya | İçerik |
| --- | --- |
| [data/portfolio.ts](data/portfolio.ts) | Profil, projeler, sosyal bağlantılar ve Türkçe ve İngilizce metinler |
| [App.tsx](App.tsx) · [style.css](style.css) | Sayfa düzeni, tema, dil ve proje bağlantıları |
| [CommandPalette.tsx](components/CommandPalette.tsx) | Proje arama ve hızlı komutlar |
| [Desk.tsx](components/Desk.tsx) | Sahnenin yüklenmesi, klavye kontrolleri ve hareket tercihleri |
| [deskModel.ts](components/deskModel.ts) · [deskPaint.ts](components/deskPaint.ts) | Monitörler, Wraith W75, ATK A9 Ultra ve yüzey dokuları |
| [deskScene.ts](components/deskScene.ts) | Kamera, monitörlerdeki içerik ve ekrana göre değişen ışık |

<details>
<summary>Görselleri güncellerken</summary>

Sol monitör, sitenin Türkçe ve İngilizce sürümlerinin açık ve koyu temalarda alınmış dört ekran görüntüsünden birini gösterir. Sitenin görünümünü değiştirirken [public/](public/) içindeki `portfolio-*.png` dosyalarını ve WebGL kullanılamadığında gösterilen `desk-*.png` görsellerini birlikte güncelle.

Ana monitörün kaydı [linkten-demo.mp4](public/linkten-demo.mp4) dosyasında. Kullanıcı hareketleri azaltmayı seçtiyse video duraklatılmış olarak başlar.

[Paylaşım kartının](public/arda-masa-v2.png) dosya adı değişirse [index.html](index.html) içindeki `og:image` ve `twitter:image` adreslerini de değiştir.

</details>
