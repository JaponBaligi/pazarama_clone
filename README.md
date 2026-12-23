# Pazarama Klonu

Eğitim amaçlı e-ticaret ön yüz klonu. Hedef site **Pazarama**'dır. Türkiye'de yaygın bir pazaryeri olduğu ve kategori, marka, mağaza, kampanya, sepet, ödeme ve hesap akışlarını birlikte barındırdığı için seçildi.

Öğretim üyesinin son beyanına göre hedef sitenin logo, ürün fotoğrafı ve vitrin görselleri bu eğitim tesliminde kullanılabilir. Proje yayımlanmaz ve sunumdan sonra depolar silinir.

## Yığın

- Nuxt 3, Vue 3, TypeScript strict, Pinia
- Express + yerel JSON katalog API (`server-api/`)
- Firebase Authentication + Cloud Firestore

Firebase anahtarları boşsa uygulama yerel demo depoya düşer. Savunma ve teslim için `.env` doldurulmalıdır; demo depo PDF'deki Firebase şartının yerine geçmez.

## Kurulum

```bash
copy .env.example .env
npm install
npm run dev
```

veya iki komut:

```bash
npm run api
npm run dev:web
```

- Arayüz: http://127.0.0.1:3000
- API: http://localhost:3001

Firebase için `.env` içindeki `NUXT_PUBLIC_FIREBASE_*` alanlarını doldurun. Authentication'da e-posta/şifre açılmalı, `firestore.rules` yayınlanmalıdır. En az bir test kullanıcısı ve örnek sipariş Firebase projesinde oluşturulmalıdır.

## Klasörler

- `pages/` rotalar
- `layouts/` şablonlar
- `components/atoms|molecules|organisms`
- `stores/` Pinia
- `composables/`
- `middleware/`
- `types/`
- `server-api/data/*.json`
- `public/images/` hedef siteden alınan vitrin ve ürün görselleri

Eski `client/` ve `server/` klasörleri önceki Vite/PostgreSQL denemesidir; `npm run dev` bunları çalıştırmaz.

## Sayfalar

| Rota | Açıklama |
|---|---|
| `/` | Ana sayfa |
| `/kategori/[slug]` | Kategori listeleme |
| `/elektronik-k-K04` ve diğer canlı kategori adresleri | İlgili `/kategori/[slug]` sayfasına yönlenir |
| `/tabletler-k-K04096` ve diğer canlı alt kategori adresleri | Alt kategori koduna göre listelenir |
| `...-p-SKU` canlı ürün adresleri | `/urun/[slug]` sayfasına yönlenir |
| `/arama` | Arama sonuçları |
| `/urun/[slug]` | Ürün detay |
| `/marka/[slug]` `/markalar` | Marka ve tüm markalar |
| `/magaza/[slug]` | Mağaza |
| `/kampanyalar` `/kampanya/[slug]` `/firsatlar` `/firsat/[slug]` | Kampanya ve fırsat |
| `/pazarama-plus` `/satis-yapin` `/fullfilment` `/firsatlar/l-pazarama-destek-ol` | Başlık kısayolları |
| `/sepet` `/sepetim` | Sepet |
| `/odeme` | Adres → kargo → ödeme |
| `/siparis/[orderNumber]` | Sipariş onayı |
| `/giris` `/kayit` `/sifre-sifirla` | Kimlik |
| `/hesabim` | Profil |
| `/hesabim/siparislerim` | Sipariş listesi |
| `/hesabim/siparislerim/[orderNumber]` | Sipariş detay |
| `/hesabim/adresler` `/hesabim/favoriler` `/hesabim/yorumlar` | Hesap |
| `/hesabim/puanlarim` `/hesabim/kuponlarim` | Puan ve kupon |
| `/hesabim/taleplerim` `/hesabim/dijital-asistan` | Talep ve asistan |
| `/hakkimizda` `/sss` `/iletisim` `/gizlilik` `/iade` `/kullanim-kosullari` | Bilgilendirme |
| `/basinda-biz` `/islem-rehberi` `/blog` `/mesafeli-satis-sozlesmesi` | Alt bilgi sayfaları |
| `/kampanya-kupon-kullanimlari` `/guvenlik-ipuclari` `/cerez-politikasi` `/ihlal` | Alt bilgi sayfaları |
| `/urun-guvenligi` `/urun-kurulum-rehberi` `/urun-geri-cekme-bilgilendirmeleri` | Ürün bilgilendirme |
| hata / 404 | `error.vue` |

Katalog: 6915 ürün, 13 kategori, 2764 marka, 2712 mağaza. Alt kategori kodlarından 917 tanesi en az bir ürüne bağlandı.

Pencereler: mini sepet, mobil menü, mobil filtre, adres ekle/düzenle, giriş modalı, hızlı önizleme, puan/kupon misafir pencereleri, çerez bildirimi, toast.

## Render modları

| Sayfa | Mod | Gerekçe |
|---|---|---|
| `/`, kategori, ürün, arama, marka, mağaza, kampanya, fırsat, markalar | SSR | SEO ve ilk yükleme |
| hakkımızda, SSS, iletişim, gizlilik, iade, kullanım koşulları, Plus, satış, fulfillment, alt bilgi bilgilendirme sayfaları | SSG | Nadir değişen içerik |
| sepet, ödeme, hesap, giriş/kayıt, sipariş onayı | CSR | Kullanıcıya özel içerik |

## Bilinen eksikler

- Demo videosu ayrıca teslim edilmelidir. Kısa rapor `RAPOR.md` dosyasındadır.
- Git geçmişinde 75 commit vardır. Görsel, katalog ve görsel onarım değişiklikleri özellik gruplarına bölünerek kaydedildi.
- Canlı alt kategori adresleri alt kategori koduyla listelenir. Katalog, her yaprak için canlı vitrinden alınan bir alt kümedir; Pazarama’daki tam ürün envanteri yoktur.
- Canlı sitedeki tüm mağaza, marka ve ürün kayıtları klon katalogunda yoktur. Eksik SKU arama sayfasına düşer.
