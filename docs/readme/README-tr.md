# PreMat — İç Mekân Stüdyosu

**Odanı 3D tasarla. Her ayrıntıyı kendine göre düzenle.**

PreMat, Three.js ve Vite ile oluşturulmuş tarayıcı tabanlı bir iç mekân tasarım stüdyosudur. Prosedürel mobilya kataloğu, düzenlenebilir 3D oda, fotoğraf referansı, proje dosyaları ve yüksek çözünürlüklü dışa aktarma sunar.

## Özellikler

Ayarlanabilir ölçüler, duvar renkleri ve zeminlerle oda oluştur. Fotoğrafı görsel referans olarak ekle; tek fotoğraf görünmeyen geometriyi yeniden oluşturmaz. 20 prosedürel model ve 20 kaplamadan üretilen 1.000 SKU varyasyonunu ara. Mobilyaları sürükle, seç, taşı, döndür, çoğalt veya sil. 40 değişikliğe kadar geri al/yinele. `.premat.json` projelerini kaydet, yerel otomatik kaydı geri yükle, 6K hedefli PNG veya etkileşimli HTML5 sahnesi dışa aktar.

## Stüdyo modları

Yörünge: döndür, yakınlaştır ve kaydır. Plan: üstten görünüm. Görünüş: önden görünüm. Gezinme: W/A/S/D ve fareyi kullan. Ölçüm: metre cinsinden mesafe için zeminde iki noktaya tıkla. Aydınlatma: sıcak stüdyo veya gün ışığı. Sunum: panelleri gizler; geri dönmek için Escape.

## Kurulum

Statik sunucu için Python 3.10+; Vite için Node.js 20+ ve npm gerekir. Klasörü çıkar, `python3 server.py` çalıştır (Windows: `py server.py`) ve `http://127.0.0.1:4173` adresini aç. Geliştirme: `npm install`, `npm run dev`. Kontrol ve derleme: `npm run check`, `npm run build`, `npm run preview`.

## Kısayollar

1 yörünge · 2 plan · 3 görünüş · 4 gezinme · 5 ölçüm · L aydınlatma · P sunum · Ctrl/⌘+K komutlar · Ctrl/⌘+Z geri al · Ctrl/⌘+Shift+Z yinele · Delete sil · Escape kapat.

## Projeler ve dışa aktarma

Projeyi kaydet düzenlenebilir JSON indirir. Projeyi aç biçimi yüklemeden önce doğrular. Otomatik kayıt tarayıcı yerel depolamasını kullanır; kalıcı kopya için projeyi indir. PNG, GPU sınırlarına bağlı olarak 6.144 piksel genişliği hedefler. HTML5 sahne verilerini içerir ve Three.js dosyasını CDN üzerinden yükler; internet gerekir. PNG/JPEG/WEBP fotoğraflar en fazla 30 MB.

## Sorun giderme

3D görünüm boşsa WebGL’yi etkinleştir ve grafik sürücülerini güncelle. Modüller yüklenmiyorsa jsDelivr erişimini kontrol et veya Vite kullan. 4173 bağlantı noktası doluysa boşalt. Büyük PNG başarısızsa GPU kullanan sekmeleri kapat. Yerel depolama büyük fotoğrafları kabul etmeyebilir; projeyi indir.

## Teknik not

Oda ve mobilyalar prosedürel Three.js ağlarıdır. 1.000 SKU, 20 modelin kaplama, ölçek ve fiyat varyasyonlarıdır; 1.000 ayrı GLB dosyası değildir. Fotoğraf referans dokusudur; yapay zekâ ile yeniden yapılandırma, GLB/GLTF içe aktarma, bağlı mağaza ve bulut eşitleme dahil değildir.

---

[English master guide](../../README.md) · PreMat Interior Studio 3.0.0
