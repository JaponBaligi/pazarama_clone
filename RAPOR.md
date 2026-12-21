# Kısa rapor

## Karşılaşılan zorluklar

Ödev başlangıçta Vue 3 + Vite, Express ve PostgreSQL üzerine kuruluydu. Son gereksinim belgesi Nuxt 3, TypeScript strict, Atomic Design sayıları, SSR/SSG/CSR ayrımı, yerel JSON Express API ve Firebase istedi. Mevcut yönlendirici, JavaScript store'lar ve PostgreSQL şeması bu yığına uymuyordu; proje Nuxt dosya yapısına yeniden kuruldu.

İkinci zorluk veri ayrımıydı. Katalog herkese açık olduğu için Express + JSON'da kaldı. Kullanıcı, sepet, favori, adres, sipariş ve yorum Firestore'a bağlandı. Pinia bu iki kaynağın istemci kopyasını tutuyor. Öğretim üyesi notu bu ayrımı doğruladı: Pinia yerel durum, Firebase kullanıcı verisi, Express sunucu kataloğu.

Üçüncü zorluk etik kurallardı. Hedef sitenin logosu, ürün fotoğrafları ve metinleri kullanılamadığı için görsel benzerlik yer tutucu görsellerle sınırlı kaldı. Yerleşim, filtre, sepet çekmecesi ve ödeme adımları pazaryeri akışına göre kuruldu; birebir marka görünümü kopyalanmadı.

Firebase anahtarları repoya konmadığı için anahtar yokken giriş ve sipariş duruyordu. Geliştirme sırasında yerel demo depo eklendi ve arayüzde açıkça yazıldı. Bu, Firebase yerine geçmez.

## Yapay zekanın katkısı

Ajan; gereksinim farkını çıkardı, Nuxt iskeletini, Express uçlarını, Atomic bileşen sayılarını, Pinia store'larını ve `routeRules` dağılımını üretti. Tekrarlayan sayfa iskeletlerinde hız kazandırdı. AI-LOG bu adımları kaydeder.

## Yapay zekanın yetersiz kaldığı noktalar

Ajan ilk denemede Pinia 3 ile `@pinia/nuxt` uyumsuzluğunu ve `.env` içindeki `PORT` değerinin Nuxt'u 3001'e çekmesini öngörmedi. Misafir sepetinin SSR sonrası Pinia payload ile sıfırlanması da ancak tarayıcı kontrolünde görüldü. Hedef siteye görsel yakınlık, ajanın ürettiği genel vitrinle sınırlı kaldı. Firebase canlı proje, 50 commit, demo videosu ve savunma hazırlığı ajan çıktısıyla kapanmaz; bunlar öğrenci tarafından tamamlanmalıdır.
