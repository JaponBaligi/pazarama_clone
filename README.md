# Pazar Clone

Eğitim amaçlı e-ticaret ön yüz klonu. Hedef site **Pazarama**'dır. Türkiye'de yaygın bir pazaryeri olduğu ve kategori, marka, mağaza, kampanya, sepet, ödeme ve hesap akışlarını birlikte barındırdığı için seçildi. Logo, ürün fotoğrafı ve metinler kopyalanmamıştır; yer tutucu görseller ve örnek katalog kullanılır.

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

Eski `client/` ve `server/` klasörleri önceki Vite/PostgreSQL denemesidir; `npm run dev` bunları çalıştırmaz.

## Sayfalar

| Rota | Açıklama |
|---|---|
| `/` | Ana sayfa |
| `/kategori/[slug]` | Kategori listeleme |
| `/arama` | Arama sonuçları |
| `/urun/[slug]` | Ürün detay |
| `/marka/[slug]` | Marka |
| `/magaza/[slug]` | Mağaza |
| `/kampanyalar` | Kampanya listesi |
| `/kampanya/[slug]` | Kampanya detay |
| `/sepet` | Sepet |
| `/odeme` | Adres → kargo → ödeme |
| `/siparis/[orderNumber]` | Sipariş onayı |
| `/giris` `/kayit` `/sifre-sifirla` | Kimlik |
| `/hesabim` | Profil |
| `/hesabim/siparislerim` | Sipariş listesi |
| `/hesabim/siparislerim/[orderNumber]` | Sipariş detay |
| `/hesabim/adresler` | Adresler |
| `/hesabim/favoriler` | Favoriler |
| `/hesabim/yorumlar` | Yorumlar |
| `/hakkimizda` `/sss` `/iletisim` `/gizlilik` `/iade` `/kullanim-kosullari` | Bilgilendirme |
| hata / 404 | `error.vue` |

Pencereler: mini sepet, mobil menü, mobil filtre, adres ekle/düzenle, giriş modalı, hızlı önizleme, toast.

## Render modları

| Sayfa | Mod | Gerekçe |
|---|---|---|
| `/`, kategori, ürün, arama, marka, mağaza, kampanya | SSR | SEO ve ilk yükleme |
| hakkımızda, SSS, iletişim, gizlilik, iade, kullanım koşulları | SSG | Nadir değişen içerik |
| sepet, ödeme, hesap, giriş/kayıt, sipariş onayı | CSR | Kullanıcıya özel içerik |

## Bilinen eksikler

- Firebase anahtarları girilmeden kimlik ve kullanıcı verisi Firestore'a yazılmaz; yerel demo depo çalışır.
- Demo videosu ayrıca teslim edilmelidir. Kısa rapor taslağı `RAPOR.md` dosyasındadır.
