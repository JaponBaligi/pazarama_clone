# Kısa Rapor

**Ders:** Web Programlama  
**Proje:** E-ticaret sitesi ön yüz klonu  
**Hedef site:** Pazarama  
**Öğrenci no:** 210101069  

Bu rapor, dönem projesinde karşılaşılan zorlukları, yapay zekâ aracının katkısını ve bu aracın yetersiz kaldığı noktaları özetler. Proje, Pazarama’nın kullanıcıya açık ön yüz akışını eğitim amacıyla yeniden kurar. Kullanılan yığın Nuxt 3, Vue 3, TypeScript, Pinia, Express ve Firebase’dir. Katalog verisi yerel JSON dosyalarından Express ile sunulur. Kullanıcı, sepet, favori, adres, sipariş ve yorum verisi Firebase Authentication ve Cloud Firestore’da tutulur. Öğretim üyesinin son beyanına göre hedef sitenin logo, ürün fotoğrafı ve vitrin görselleri bu eğitim tesliminde kullanılmıştır. Proje yayımlanmaz; sunumdan sonra depolar silinir.

## 1. Karşılaşılan zorluklar

İlk sürüm Vue 3, Vite, Express ve PostgreSQL üzerine kurulmuştu. Son gereksinim belgesi Nuxt 3, TypeScript strict, sayfa bazlı SSR/SSG/CSR ayrımı, yerel JSON API ve Firebase istedi. Mevcut Vue Router yapısı, JavaScript store’lar ve PostgreSQL şeması bu yığına doğrudan taşınamadı. Proje Nuxt dosya düzenine göre yeniden kuruldu.

Veri ikiye ayrıldı. Ürün, kategori, marka, kampanya ve banner herkese açık olduğu için Express ve JSON dosyalarında bırakıldı. Kullanıcıya özel kayıtlar Firestore’a alındı. Pinia bu iki kaynağın istemci tarafındaki kopyasını tutar.

Kurulum sırasında üç teknik hata çıktı. Pinia 3, projedeki `@pinia/nuxt` sürümüyle uyuşmadı; Pinia 2.3.1’e geçildi. `.env` dosyasındaki `PORT=3001` değeri Nuxt geliştirme sunucusunu da 3001’e çekti. Katalog API’sinin portu `API_PORT` adına alındı. Misafir sepeti, sunucu tarafı render sonrası Pinia yüküyle sıfırlanıyordu. Sepet ve favori okuması uygulamanın tarayıcıda bağlanmasından sonraya alındı.

Bilinmeyen bir adres açıldığında sayfa 404 yerine 500 dönüyordu. Nuxt’un hata nesnesindeki sorgu alanı normal nesne prototipine sahip değildi. Pinia bu nesnede `hasOwnProperty` arayınca işlem kırılıyordu. Sunucu eklentisi, render sonrası yükteki bu nesneleri düz nesneye çevirerek hatayı kapattı.

Görsel benzerlik için canlı sitedeki logo, favicon, ana sayfa bannerları ve popüler mağaza ürün fotoğrafları alındı. CDN, tarayıcı başlığı olmayan istekleri reddetti. Görseller `curl` ile indirildi; bazı yanıtlar AVIF geldi. Mağaza sayfalarındaki kopya örnek ürünler canlı ürün kayıtlarıyla değiştirildi. Canlı kategori, marka, mağaza ve `-p-SKU` ürün adresleri klon rotalarına yönlendirildi. `/sutas` yönlendirmesi Türkçe karakter yüzünden 500 dönüyordu; hedef sorgu yüzde kodlamasıyla düzeltildi.

Katalog başta 13 üst kategoriden oluşuyordu. `/kombi-k-K04158` gibi alt kategori adresleri üst kategori listesine düşüyordu. Canlı alt kategori vitrinlerinden ürün alındı, kayıtlara alt kategori kodu yazıldı ve liste bu koda göre filtrelendi. Bazı canlı adresler `curl` ile boş Nuxt kabuğu döndü; bu kartlar tarayıcıdan okundu. Katalog, her yaprak için canlı vitrinin bir alt kümesidir.

Bazı ürün dosyaları görsel yerine Cloudflare HTML olarak kaydedilmişti. Ana sayfadaki boş kartlar bu yüzden çıktı. HTML yanıtlar ayıklandı, dosyalar yeniden indirildi. Türkçe karakterli ürün adreslerinde görsel yolu tarayıcıda 404 dönüyordu; dosya adı sadeleştirildi ve ürün sorgusu kodlanmış slug değerini kabul edecek şekilde düzeltildi.

## 2. Yapay zekânın katkısı

Geliştirmede Cursor içindeki kodlama ajanı kullanıldı. Ajan, gereksinim belgesi ile ilk sürüm arasındaki farkı listeledi. Nuxt klasörleri, `routeRules` dağılımı, Express uçları, örnek JSON veri, Atomic Design bileşenleri, Pinia store’ları ve form doğrulama iskeletleri bu listeden üretildi. Ana sayfa vitrini, mağaza katalogları ve alt bilgi sayfaları canlı siteyle karşılaştırılarak tamamlandı.

Ajan çıktısı doğrudan teslim metni sayılmadı. `nuxt typecheck`, `nuxt build` ve `nuxt generate` çalıştırıldı. Ana sayfa, arama, kategori, ürün, sepet, kayıt ve ödeme tarayıcıda denendi. Kullanılan istemler, üretilen çıktının kısa değerlendirmesi ve sonradan yapılan düzeltmeler `AI-LOG.md` dosyasındadır. Yığın, katman kuralları ve yasaklar `AGENTS.md` dosyasına yazıldı.

## 3. Yapay zekânın yetersiz kaldığı noktalar

Ajan, Pinia sürüm uyumsuzluğunu ve `PORT` değişkeninin Nuxt’u etkileyeceğini ilk kurulumda öngörmedi. Misafir sepetinin silinmesi ve 404 sayfasının 500 dönmesi de kod üretildiği anda değil, uygulama çalıştırılınca görüldü. Tip denetimindeki `useApi` hatası da aynı şekilde sonradan düzeltildi.

Hedef siteye görsel yakınlık, ajanın ilk genel vitrin çıktısıyla sağlanmadı. Canlı DOM ölçüleri ve görseller sonradan tek tek alındı. Alt kategori listesinin üst kategoriye düşmesi de ilk catch-all çözümünde kaldı; kod filtrelemesi sonradan eklendi. Firebase projesinin açılması, e-posta/şifre girişinin etkinleştirilmesi, güvenlik kurallarının yayınlanması ve anahtarların `.env` dosyasına yazılması ajan bağlamına konmadı.

Commit geçmişi geliştirme sırasında düzenli tutulmadı. Teslim öncesinde 61 commit oluşturuldu. Sonraki görsel, sayfa ve katalog değişiklikleri PDF’deki küçük ve sık commit kuralına göre özellik gruplarına bölündü. Bozuk ürün görselleri ve kodlanmış ürün adresleri ayrı commit’lere alındı. Demo videosu henüz hazırlanmadı. Savunmada her store, rota ve API ucunun açıklanması öğrenciye aittir.

Yapay zekâ kod ve taslak üretebilir. Hangi yığının seçileceği, çıktının çalışıp çalışmadığı ve teslim edilen işin sorumluluğu öğrencidedir.
