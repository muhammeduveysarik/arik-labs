# ARIK LABS — Web Sitesi

Otomotiv siber güvenliği odaklı kişisel Ar-Ge laboratuvarım **ARIK LABS**'in sitesi.
İlk prototipim **PROTO-01**'in (telefonla kontrol edilen araç) yapım sürecini,
tehdit modelini, yol haritasını ve geliştirme günlüğünü burada paylaşıyorum.

- Sadece **HTML + CSS + az miktarda düz JavaScript**. Framework yok, build adımı yok.
- Vercel'e doğrudan deploy edilebilir statik site.
- Mobil öncelikli, erişilebilir (klavye ile gezinme, alt metinler, kontrast), SEO ve Open Graph etiketleri hazır.

## Klasör yapısı

```
.
├── index.html          Ana sayfa
├── proje.html          PROTO-01 detay sayfası
├── guvenlik.html       Tehdit modeli + etik beyan
├── yol-haritasi.html   6 fazlık yol haritası
├── gunluk.html         Geliştirme günlüğü (devlog)
├── hakkimda.html       Hakkımda
├── iletisim.html       İletişim
├── 404.html            Bulunamayan sayfa
├── css/style.css       Tüm sayfaların ortak stili
├── js/main.js          Mobil menü + kaydırınca belirme animasyonu
├── images/             Araç ve profil fotoğrafları (bkz. images/README.md)
├── assets/             Favicon, sosyal medya görseli (og-image.png), manifest
├── robots.txt, sitemap.xml, vercel.json
```

## Yerelde açmak

Herhangi bir basit sunucu yeterli (dosyaya çift tıklamak yerine sunucu kullan;
bağlantılar `/` ile başladığı için böylesi doğru çalışır):

```bash
python3 -m http.server 8080
```

Sonra tarayıcıda `http://localhost:8080` adresini aç.

## Nasıl düzenlenir?

1. **`DÜZENLE` yorumlarını bul.** Doldurman gereken her yer `<!-- DÜZENLE: ... -->`
   yorumuyla işaretli. Hepsini listelemek için:
   ```bash
   grep -rn "DÜZENLE" --include="*.html" --include="*.css" --include="*.txt" --include="*.xml" .
   ```
2. **"Belirtilecek" yazan alanlar** henüz bilinmeyen bilgilerdir (motor sürücü, motorlar,
   pil, üniversite adı vb.). Bunları gerçek bilgilerle değiştir. Uydurma rakam yazma.
3. **Fotoğraflar:** Fotoğrafı `/images` klasörüne koy, ilgili `<div class="ph" ...>`
   yer tutucusunu hemen üstündeki `DÜZENLE` yorumundaki `<img ...>` satırıyla değiştir.
   `alt` metnine fotoğrafta ne göründüğünü yaz.
4. **Renk:** Tek vurgu rengi `css/style.css` içinde `--accent` değişkenidir.
5. **Menü / alt bilgi:** Her sayfada aynı kopyası var. Bir bağlantıyı değiştirirsen
   tüm `.html` dosyalarında değiştir.
6. **Alan adı:** Kendi alan adını alınca `https://ariklabs.vercel.app` geçen her yeri
   (HTML `<head>` kısımları, `robots.txt`, `sitemap.xml`) değiştir.

## Yeni devlog kaydı nasıl eklenir?

1. `gunluk.html` dosyasını aç. Listenin en üstünde yorum içinde hazır bir
   **YENİ KAYIT ŞABLONU** var.
2. Şablondaki `<article> ... </article>` bloğunu kopyala, `<!--` `-->` işaretleri
   olmadan listenin **en üstüne** (şablonun hemen altına) yapıştır.
3. Doldur:
   - `id="kayit-004"` ve `#004` → bir önceki numaranın bir fazlası
   - `<time datetime="2026-12-01">1 Aralık 2026</time>` → tarih (datetime `YYYY-AA-GG`)
   - Kategori, başlık (`<h2>`), metin ve etiketler (`<li>Etiket</li>`)
4. **Ana sayfayı güncelle:** `index.html` içindeki "Son kayıtlar" bölümünde
   en yeni 3 kayıt gösterilir. Yeni kaydı oraya da en üste ekle, en alttakini sil.
   Ana sayfada başlık etiketi `<h3>` olmalı (gunluk.html'de `<h2>`).
5. Ana sayfadaki "Günlük kaydı" rakamını bir artır.

## Vercel'e deploy

1. Bu repoyu GitHub'a gönder.
2. vercel.com → **Add New → Project** → repoyu seç.
3. Framework Preset: **Other**. Build Command ve Output Directory **boş** kalsın.
4. **Deploy**. `404.html` Vercel tarafından otomatik kullanılır; `vercel.json`
   önbellek ve güvenlik başlıklarını ekler.

## Kontrol listesi (yayından önce)

- [ ] Tüm `DÜZENLE` yorumları gözden geçirildi
- [ ] Fotoğraflar sıkıştırıldı (her biri ~300 KB altı) ve alt metinleri yazıldı
- [ ] Alan adı adresleri güncellendi
- [ ] Lighthouse (Chrome DevTools → Lighthouse) ile tekrar ölçüldü

## Etik

Bu sitedeki tüm güvenlik çalışmaları yalnızca bana ait araçlarda yapılır.
Ayrıntılar: `guvenlik.html` → Etik beyan.
