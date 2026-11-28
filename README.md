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
- [Sitede neler var?](#sitede-neler-var)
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

## Sitede neler var?

| Sayfa | İçerik |
|---|---|
| Ana sayfa | Slogan, PROTO-01, rakamlar, yol haritası özeti, son kayıtlar |
| PROTO-01 | Teknik özellikler, yapım süreci, sorunlar, galeri |
| Güvenlik | Tehdit modeli, risk seviyeleri, çözüm planları, etik beyan |
| Yol haritası | 6 fazlık gelişim planı |
| Günlük | Geliştirme günlüğü: kararlar, testler, öğrendiklerim |
| Hakkımda | Ben kimim, neler öğreniyorum |
| İletişim | E-posta, LinkedIn, GitHub |

## Etik beyan

Bu projedeki tüm güvenlik testleri **yalnızca bana ait araçlar** üzerinde, kontrollü bir
ortamda yapılır. Başka kişilere veya kurumlara ait hiçbir araç, cihaz ya da ağ üzerinde
izinsiz test yapılmaz. Ayrıntılar sitenin Güvenlik sayfasında.

---

Site HTML, CSS ve az miktarda JavaScript ile yazıldı. Düzenleme notları: [DUZENLEME.md](DUZENLEME.md)

© 2026 ARIK LABS · Muhammed Üveys Arık
