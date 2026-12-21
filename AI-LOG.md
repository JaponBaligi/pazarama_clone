# AI-LOG

## 1. Gereksinim farkı
- Araç: Cursor / Composer
- İstem: Son PDF'e göre mevcut Vue/Vite klonu neyi karşılıyor?
- Değerlendirme: Nuxt, TypeScript, Firebase ve JSON Express yoktu. Bu teşhis doğruydu; dönüşüm bu boşluklara göre yapıldı.

## 2. Pinia / Firebase / Express
- Araç: Cursor / Composer
- İstem: Favori ve auth için Firebase, katalog için Pinia + Express çakışır mı?
- Değerlendirme: Çakışmaz. Pinia istemci state, Firebase kullanıcı verisi, Express katalog sunucusudur. Store'lar bu ayrıma göre yazıldı.

## 3. Nuxt iskeleti
- Araç: Cursor / Composer
- İstem: PDF'deki Nuxt 3 + TS strict yapısını kur.
- Değerlendirme: `pages/`, `layouts/`, `routeRules` eklendi. Eski Vite router kaldırılacak.

## 4. Katalog API
- Araç: Cursor / Composer
- İstem: 100+ ürün ve 12 Express GET ucu üret.
- Değerlendirme: 120 örnek ürün, 12 kategori, 12 marka üretildi. Gerçek Pazarama görselleri kullanılmadı.

## 5. Atomic bileşenler
- Araç: Cursor / Composer
- İstem: 15 atom, 12 molecule, 8 organism üret.
- Değerlendirme: Sayılar karşılandı. ProductCard molecule olarak store kullanmıyor; ProductGrid organism store kullanıyor.

## 6. Pinia store'ları
- Araç: Cursor / Composer
- İstem: auth, cart, favorites, catalog, ui store'larını yaz.
- Değerlendirme: Auth/favori/sepet Firebase'e, katalog Express'e bağlandı.

## 7. Render modları
- Araç: Cursor / Composer
- İstem: SSR / SSG / CSR dağılımını routeRules ile kur.
- Değerlendirme: Vitrin SSR, statik sayfalar prerender, hesap/sepet CSR.

## 8. Form doğrulama
- Araç: Cursor / Composer
- İstem: Giriş, kayıt, adres, ödeme formlarına istemci doğrulaması ekle.
- Değerlendirme: `useFormValidation` ile hata mesajları üretildi.

## 9. Firebase kuralları
- Araç: Cursor / Composer
- İstem: Kullanıcı yalnızca kendi verisine erişsin.
- Değerlendirme: `firestore.rules` owner kontrolü içeriyor. Canlı proje anahtarı henüz yok.

## 10. Doğrulama
- Araç: Cursor / Composer
- İstem: `nuxt build` ve ana akışları çalıştır.
- Değerlendirme: `nuxt build` ve `nuxt generate` hatasız bitti. Tarayıcıda ana sayfa, arama, kategori, ürün, sepete ekleme, mini sepet, giriş doğrulaması ve ödeme için giriş yönlendirmesi kontrol edildi. Misafir sepetinin SSR sayfalarında Pinia payload ile ezilmesi `app:mounted` hidrasyonu ile düzeltildi.

## 11. Kalan PDF boşlukları
- Araç: Cursor / Composer
- İstem: PDF gereksinimlerini karşılamaya devam et.
- Değerlendirme: Typecheck hataları, eksik Open Graph etiketleri, kullanılmayan arama önerisi, ödeme formu kart doğrulaması, adres düzenleme ve yükleme/hata durumları kapatıldı. Firebase anahtarı olmadığı için kullanıcı verisi yerel demo depoya da yazılabiliyor; bu yol README'de Firebase şartının yerine geçmediği belirtilerek ayrıldı. Bilinmeyen rota 404 sayfası Pinia payload hatası yüzünden 500 dönüyordu; null prototype sorgu nesnesi sunucu eklentisinde düzeltildi.
