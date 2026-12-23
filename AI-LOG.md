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

## 12. Canlı vitrin ve PDF kapanışı
- Araç: Cursor / Composer
- İstem: Tüm PDF maddelerini karşıla; öğretim üyesi canlı siteden görsel alınmasına izin verdi.
- Değerlendirme: Ana sayfa kromu, hızlı bakış, sponsor rafları ve başlık sayfaları canlı siteye yaklaştırıldı. Popüler mağazaların kopya katalogları canlı ürün adı, fiyat ve fotoğrafla değiştirildi. Alt bilgideki Pazarama bilgilendirme bağlantıları için iç sayfalar eklendi. Canlı kategori adresleri klon rotalarına yönlendirildi. README ve RAPOR, görsellerin öğretim üyesi izniyle kullanıldığını yazacak şekilde güncellendi. Demo videosu ve yeni commit'ler bu kayıtta üretilmedi.

## 13. Canlı adres, ince mağaza ve teslim kontrolü
- Araç: Cursor / Composer
- İstem: PDF maddelerini kapat; öğretim üyesinin son beyanı geçerli, canlı görseller kullanılabilir.
- Değerlendirme: Catch-all rota canlı kategori, mağaza ve ürün adreslerini çözdü. İnce kalan mağaza katalogları ve alt bilgi ürünleri canlı vitrinden dolduruldu. `/sutas` yönlendirmesindeki Türkçe karakter 500 hatası yüzde kodlamasıyla giderildi. Çerez bildirimi, üyelik sözleşmesi bölümü ve alt bilgi sosyal bağlantıları eklendi. `nuxt typecheck` hatasız bitti. Demo videosu ve commit teslimi öğrenciye bırakıldı.

## 14. Tohum katalog, alt kategori ve vitrin boşlukları
- Araç: Cursor / Composer
- İstem: Öğrenci teslimi gerektirmeyen kalan klon işlerini kapat.
- Değerlendirme: `p001`–`p120` tohum ürünleri, sahte markalar ve `Clone Market` mağazaları katalogdan çıkarıldı. Süper Saatler canlı mağaza ürünlerini gösteriyor. Mega menü canlı alt kategori bağlantılarını kullanıyor. `/tabletler-k-K04096` gibi adresler üst kategori içinde alt kategori adına göre listeleniyor. Alt bilgide canlı popüler mağaza, arama ve ürün bağlantıları eklendi. `nuxt typecheck` hatasız bitti. Demo videosu ve commit teslimi öğrenciye bırakıldı.

## 15. Alt kategori kataloğu
- Araç: Cursor / Composer
- İstem: Alt kategori sayfalarının üst kategori ürünlerine düşmesini gider.
- Değerlendirme: Canlı alt kategori vitrinlerinden ürün alındı, `subcategoryCodes` ile etiketlendi ve `/api/products` bu koda göre filtrelendi. `/kombi-k-K04158` 8 kombi, `/tabletler-k-K04096` 12 tablet, `/apple/tabletler-k-K04096` 6 iPad gösterdi. `/pet-shop-k-K11228` `/kategori/petshop` sayfasına yönlendi; Pet Shop listesi 126 üründü. Üst kategori yedeği kaldırıldı. `nuxt typecheck` hatasız bitti. Katalog hâlâ canlı siteden alınmış bir alt kümedir.

## 16. Commit bölme
- Araç: Cursor / Composer
- İstem: Değişiklikleri PDF kurallarına göre commit et.
- Değerlendirme: Görsel, krom, ana sayfa, listeleme, hesap, bilgi sayfaları, canlı rota ve katalog işleri ayrı commit’lere bölündü. `.env` ve deneme fotoğraf klasörleri dışarıda bırakıldı. `nuxt typecheck` commit öncesi hatasız bitti. Demo videosu öğrenciye bırakıldı.

## 17. Ürün görsellerinin onarımı
- Araç: Cursor / Composer
- İstem: Eksik görünen ürün fotoğraflarını denetle ve göster.
- Değerlendirme: Bazı alt kategori dosyaları görsel yerine Cloudflare HTML olarak kaydedilmişti. Bu dosyalar canlı CDN’den yeniden indirildi. İçe aktarıcı artık görsel olmayan yanıtı reddediyor. Türkçe karakterli SKU dosya adı yüzde kodlu kaldığı için İmt ürün fotoğrafı 404 dönüyordu; dosya `IMT1088001.jpg` adına alındı. Ürün sorgusu kodlanmış slug değerini çözüyor. Ana sayfa, kategori listeleri ve ürün sayfalarında tarayıcı görselleri yüklendi. `nuxt typecheck` hatasız bitti. Demo videosu öğrenciye bırakıldı.

## 18. Görsel onarım commitleri
- Araç: Cursor / Composer
- İstem: Görsel onarımını ve proje kayıtlarını commit et.
- Değerlendirme: Bozuk alt kategori görselleri, kodlanmış ürün yolu düzeltmesi ve doküman güncellemesi ayrı commit’lere alındı. `.env` ile deneme fotoğraf klasörleri dışarıda bırakıldı. Demo videosu öğrenciye bırakıldı.
