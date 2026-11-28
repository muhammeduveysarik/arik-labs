# /images

| Dosya | Kullanıldığı yer |
|---|---|
| `proto-01-tamamlandi.jpg` | Ana sayfa PROTO-01 kartı, proje.html kapak (FIG.02) ve galeri "Son hâl" |
| `proto-01-montaj.jpg` | proje.html kapak (FIG.03) ve galeri "Montaj" |

proje.html galerisinde hâlâ yer tutucu olan kareler: Parçalar, Kablolama, Yazılım, İlk test.
Yeni fotoğraf ekleyince ilgili `<div class="ph" ...>` satırını şu kalıpla değiştir:

```html
<img class="photo" src="/images/DOSYA.jpg" alt="Fotoğrafta ne göründüğünü anlatan cümle" width="1200" height="1600" loading="lazy" decoding="async">
```

İpuçları: Fotoğrafı yüklemeden önce en uzun kenarı ~1600 px olacak şekilde küçült ve
sıkıştır (ör. squoosh.app). 300 KB altı idealdir. iPhone fotoğraflarındaki konum
bilgisini (EXIF/GPS) silmeyi unutma; squoosh bunu otomatik yapar.
