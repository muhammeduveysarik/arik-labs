# ARIK LABS

**Otomotiv siber güvenliği laboratuvarı.** Kendi araçlarımı üretiyor, onlara saldırarak
açıklarını buluyor, kapatıyor ve tüm süreci açıkça belgeliyorum.

<!-- DÜZENLE: Vercel adresi belli olunca aşağıdaki "Canlı site" bağlantısını güncelle. -->
**Canlı site:** _yakında_ · **İletişim:** [muveysarik6@gmail.com](mailto:muveysarik6@gmail.com) · [LinkedIn](https://www.linkedin.com/in/muveys/)

<p align="center">
  <img src="images/proto-01-tamamlandi.jpg" alt="PROTO-01: akrilik şasi üzerinde Arduino Uno, L298N motor sürücü ve iki DC motorlu araç" width="420">
</p>

---

## İçindekiler

- [Proje hakkında](#proje-hakkında)
- [Sayfalar](#sayfalar)
- [Teknik yapı](#teknik-yapı)
- [Yerelde çalıştırma](#yerelde-çalıştırma)
- [Siteyi düzenleme](#siteyi-düzenleme)
- [Yeni günlük (devlog) kaydı ekleme](#yeni-günlük-devlog-kaydı-ekleme)
- [Yayına alma (Vercel)](#yayına-alma-vercel)
- [Etik beyan](#etik-beyan)

---

## Proje hakkında

**PROTO-01**, telefonla Bluetooth üzerinden kontrol edilen deneysel bir araç. Amacı hız ya
da görünüş değil: gerçek bir aracın kablosuz bağlantısında yaşanabilecek güvenlik
sorunlarını küçük ve kontrollü bir ortamda incelemek.

| Bileşen | Değer |
|---|---|
| Kontrol kartı | Arduino Uno |
| Kablosuz bağlantı | Bluetooth (HC-05 / HC-06) |
| Motor sürücü | L298N |
| Tahrik | 2× DC redüktörlü motor + sarhoş teker (2WD) |
| Durum | Faz 1 tamamlandı · Faz 2 (güvenli bağlantı) sürüyor |

**Yol haritası:** Kumandalı araç → Güvenli bağlantı → Sensörler ve otomatik fren →
CAN Bus → Kontrollü güvenlik testleri → Otonom ve güvenli araç

## Sayfalar

| Dosya | İçerik |
|---|---|
| `index.html` | Ana sayfa: slogan, PROTO-01, rakamlar, yol haritası özeti, son kayıtlar |
| `proje.html` | PROTO-01: teknik özellikler, yapım süreci, sorunlar, galeri |
| `guvenlik.html` | Tehdit modeli, risk seviyeleri, çözüm planları, etik beyan |
| `yol-haritasi.html` | 6 fazlık yol haritası |
| `gunluk.html` | Geliştirme günlüğü (devlog) |
| `hakkimda.html` | Hakkımda |
| `iletisim.html` | İletişim |
| `404.html` | Bulunamayan sayfa |

## Teknik yapı

- Sadece **HTML + CSS + az miktarda düz JavaScript**. Framework yok, build adımı yok.
- Mobil öncelikli, klavye ile gezilebilir, ekran okuyucu uyumlu.
- SEO etiketleri, Open Graph önizlemesi, favicon, `sitemap.xml` ve `robots.txt` hazır.
- Hafif tutuldu: Lighthouse (mobil) hedefi 90+.

```text
arik-labs/
├── index.html, proje.html, guvenlik.html, yol-haritasi.html,
│   gunluk.html, hakkimda.html, iletisim.html, 404.html
├── css/
│   └── style.css        Tüm sayfaların ortak stili
├── js/
│   └── main.js          Mobil menü ve kaydırınca belirme animasyonu
├── images/              Araç fotoğrafları (bkz. images/README.md)
├── assets/              Favicon, sosyal medya görseli, manifest
├── robots.txt
├── sitemap.xml
└── vercel.json          Önbellek ve güvenlik başlıkları
```

## Yerelde çalıştırma

Bağlantılar `/` ile başladığı için dosyaya çift tıklamak yerine basit bir sunucu kullan:

```bash
python3 -m http.server 8080
```

Ardından tarayıcıda `http://localhost:8080` adresini aç.

## Siteyi düzenleme

**1. `DÜZENLE` yorumlarını bul.** Doldurulması gereken her yer HTML içinde
`<!-- DÜZENLE: ... -->` yorumuyla işaretli. Hepsini listelemek için:

```bash
grep -rn "DÜZENLE" --include="*.html" --include="*.txt" --include="*.xml" .
```

**2. "Belirtilecek" yazan alanları doldur.** Bunlar henüz bilinmeyen bilgiler
(pil voltajı, kontrol uygulaması, üniversite adı vb.). Uydurma rakam yazma.

**3. Fotoğraf ekle.** Fotoğrafı `images/` klasörüne koy ve ilgili yer tutucu
`<div class="ph" ...>` satırını şu kalıpla değiştir:

```html
<img class="photo" src="/images/DOSYA.jpg" alt="Fotoğrafta ne göründüğü" width="1200" height="1600" loading="lazy" decoding="async">
```

**4. Renk.** Sitenin tek vurgu rengi `css/style.css` içindeki `--accent` değişkenidir.

**5. Menü ve alt bilgi.** Her sayfada aynı kopyası var; bir bağlantıyı değiştirirsen
tüm `.html` dosyalarında değiştir.

**6. Alan adı.** `https://ariklabs.vercel.app` geçen her yeri (HTML `<head>` kısımları,
`robots.txt`, `sitemap.xml`) gerçek adresle değiştir.

## Yeni günlük (devlog) kaydı ekleme

1. `gunluk.html` dosyasını aç. Listenin en üstünde, yorum içinde **YENİ KAYIT ŞABLONU** var.
2. Şablondaki `<article> … </article>` bloğunu kopyala ve yorum işaretleri olmadan
   şablonun hemen altına yapıştır.
3. Şunları doldur:

   | Alan | Örnek |
   |---|---|
   | Kayıt numarası | `id="kayit-004"` ve `#004` (bir öncekinin bir fazlası) |
   | Tarih | `<time datetime="2026-12-01">1 Aralık 2026</time>` |
   | İçerik | Kategori, başlık (`<h2>`), metin, etiketler (`<li>Etiket</li>`) |

4. `index.html` içindeki **Son kayıtlar** bölümüne de aynı kaydı en üste ekle, en
   alttakini sil. Ana sayfada başlık etiketi `<h3>` olmalı.
5. Ana sayfadaki **Günlük kaydı** rakamını bir artır.

## Yayına alma (Vercel)

1. [vercel.com](https://vercel.com) → **Continue with GitHub** ile giriş yap.
2. **Add New… → Project** → `arik-labs` deposunu seç → **Import**.
3. Framework Preset: **Other**. Build Command ve Output Directory **boş** kalsın.
4. **Deploy**.

Bundan sonra `main` dalına yapılan her push siteyi otomatik günceller.
`404.html` Vercel tarafından otomatik kullanılır.

## Etik beyan

Bu projedeki tüm güvenlik testleri **yalnızca bana ait araçlar** üzerinde, kontrollü bir
ortamda yapılır. Başka kişilere veya kurumlara ait hiçbir araç, cihaz ya da ağ üzerinde
izinsiz test yapılmaz. Ayrıntılar: [`guvenlik.html`](guvenlik.html).

---

© 2026 ARIK LABS · Muhammed Üveys Arık
