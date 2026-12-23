<script setup lang="ts">
const catalog = useCatalogStore()
if (!catalog.categories.length) {
  catalog.categories = await useApi().get('/api/categories')
}

const popularStores = [
  { name: 'Penti', to: '/penti' },
  { name: 'English Home', to: '/english-home' },
  { name: 'Unilever', to: '/magaza/unilever' },
  { name: 'Dermoeczanem', to: '/magaza/dermoeczanem' },
  { name: 'Boyner', to: '/magaza/boyner' },
  { name: 'Monster Notebook', to: '/magaza/monster-notebook' },
  { name: 'Mavi Jeans', to: '/magaza/mavi' },
  { name: 'Jack & Jones', to: '/jack-jones' },
  { name: 'Stanley', to: '/stanley' },
  { name: 'Gürgençler', to: '/magaza/gurgencler-apple' },
  { name: 'Defacto', to: '/magaza/defacto' },
  { name: 'The North Face', to: '/the-north-face' },
  { name: 'Bellona', to: '/bellona' },
  { name: 'Tefal', to: '/tefal' },
  { name: 'Henkel', to: '/magaza/henkel' },
  { name: 'Dyson', to: '/dyson' },
  { name: 'Loreal Paris', to: '/loreal-paris' },
  { name: 'Apple', to: '/apple' },
  { name: 'Samsung', to: '/samsung' },
  { name: 'Koray Spor', to: '/magaza/korayspor' },
  { name: 'Lenovo', to: '/lenovo' },
  { name: 'Sportive', to: '/magaza/sportive' },
  { name: 'Lumberjack', to: '/lumberjack' },
  { name: 'Salomon', to: '/salomon' },
  { name: 'Nike', to: '/nike' },
  { name: 'adidas', to: '/adidas' },
  { name: 'Arzum', to: '/arzum' },
  { name: 'Suwen', to: '/suwen' },
  { name: 'Nespresso', to: '/nespresso' },
  { name: 'Goodyear', to: '/goodyear' },
]

const popularSearches = [
  { name: 'iPad', to: '/apple/tabletler-k-K04096' },
  { name: 'Bosch Dikey Süpürge', to: '/bosch/sarjli-dikey-supurge-k-K04136' },
  { name: 'Kombi', to: '/kombi-k-K04158' },
  { name: 'Cep Telefonu', to: '/cep-telefonu-k-K03043' },
  { name: 'Ps5 Fiyat', to: '/playstation-5-konsol-k-K09018' },
  { name: 'Çamaşır Kurutma Makinesi', to: '/kurutma-makinesi-k-K04012' },
  { name: 'Ankastre Set', to: '/ankastre-set-k-K04004' },
  { name: 'Fakir Dikey Süpürge', to: '/fakir/sarjli-dikey-supurge-k-K04136' },
  { name: 'Samsung Tv', to: '/samsung/televizyon-k-K04188' },
  { name: 'Fabrika Çanta', to: '/fabrika/kadin-omuz-cantasi-k-K02084' },
  { name: 'Dyson Süpürge', to: '/dyson/supurge-k-K04134' },
  { name: 'Bilezik Fiyatları', to: '/bilezik-k-K02126' },
  { name: 'Arçelik Çaycı', to: '/arcelik/cay-makineleri-k-K04108' },
  { name: '205 55 R16 Kış Lastiği', to: '/oto-lastikler-20555r16-k-K12641' },
  { name: 'Macbook', to: '/apple/dizustu-bilgisayar-k-K04078' },
  { name: 'Bulaşık Makinesi', to: '/bulasik-makinesi-k-K04006' },
  { name: 'Koltuk Yıkama Makinesi', to: '/hali-yikama-makineleri-k-K04255' },
]

const popularProducts = [
  { name: 'iPhone 17 Pro Max', to: '/apple-iphone-17-pro-max-256-gb-siyah-cep-telefonu-apple-turkiye-garantili-p-195950639254' },
  { name: 'iPhone 17 Pro', to: '/iphone-17-pro-256gb-deep-blue-mg8j4tua-p-195950627602' },
  { name: 'Galaxy S25 Ultra', to: '/samsung-galaxy-s25-ultra-512-gb-12-gb-ram-mavi-cep-telefonu-samsung-turkiye-garantili-p-8806095849171' },
  { name: 'iPhone 13', to: '/apple-iphone-13-beyaz-128-gb-4-gb-ram-61-inc-12-mp-akilli-telefon-p-194252707524' },
  { name: 'iPhone 15', to: '/apple-iphone-15-128-6-gb-ram-5g-apple-turkiye-garantili-p-195949036040' },
  { name: 'iPhone 17', to: '/iphone-17-256gb-mist-blue-mg6l4tua-p-195950643947' },
  { name: 'Galaxy A56', to: '/samsung-galaxy-a56-5g-256gb-antrasit-p-8806097054542' },
  { name: 'Redmi 15C', to: '/xiaomi-redmi-15c-8gb-ram-256gb-rom-yesil-p-6932554456276' },
  { name: 'iPhone 16e', to: '/apple-iphone-16e-128gb-beyaz-p-195950051223' },
  { name: 'Galaxy S25FE', to: '/samsung-galaxy-s25fe-8256-gb-gece-siyahi-cep-telefonu-p-8806097662228' },
]

const popularBrands = [
  { name: 'Samsung', to: '/samsung' },
  { name: 'Apple', to: '/apple' },
  { name: 'Xiaomi', to: '/xiaomi' },
  { name: 'Philips', to: '/philips' },
  { name: 'Boyner', to: '/magaza/boyner' },
  { name: 'Mavi', to: '/mavi' },
  { name: 'Hotiç', to: '/hotic' },
  { name: 'Loreal', to: '/magaza/loreal' },
  { name: 'Avon', to: '/avon' },
  { name: 'Eti', to: '/eti' },
  { name: 'Sütaş', to: '/sutas' },
  { name: 'Adidas', to: '/adidas' },
  { name: 'Nike', to: '/nike' },
  { name: 'Ebebek', to: '/magaza/ebebek' },
  { name: 'Sleepy', to: '/sleepy' },
]
</script>

<template>
  <footer class="footer">
    <div class="footer__seo">
      <div class="container footer__popular">
        <section class="footer__popular-col">
          <h2>Popüler Mağazalar</h2>
          <div class="footer__popular-links">
            <NuxtLink v-for="item in popularStores" :key="item.to + item.name" :to="item.to">
              {{ item.name }}
            </NuxtLink>
          </div>
        </section>
        <section class="footer__popular-col">
          <h2>Popüler Aramalar</h2>
          <div class="footer__popular-links">
            <NuxtLink v-for="item in popularSearches" :key="item.to" :to="item.to">
              {{ item.name }}
            </NuxtLink>
          </div>
        </section>
        <section class="footer__popular-col">
          <h2>Popüler Ürünler</h2>
          <div class="footer__popular-links">
            <NuxtLink v-for="item in popularProducts" :key="item.to" :to="item.to">
              {{ item.name }}
            </NuxtLink>
          </div>
        </section>
        <section class="footer__popular-col">
          <h2>Popüler kategoriler</h2>
          <div class="footer__popular-links">
            <NuxtLink v-for="category in catalog.categories" :key="category.id" :to="`/kategori/${category.slug}`">
              {{ category.name }}
            </NuxtLink>
          </div>
        </section>
        <section class="footer__popular-col">
          <h2>Markalar</h2>
          <div class="footer__popular-links">
            <NuxtLink v-for="brand in popularBrands" :key="brand.to" :to="brand.to">
              {{ brand.name }}
            </NuxtLink>
            <NuxtLink to="/markalar">Tüm Markalar</NuxtLink>
          </div>
        </section>
      </div>
      <div class="container footer__trust">
        <div>
          <h3>Güvenli Alışveriş</h3>
          <p>Ödeme ve adres bilgilerini kaydederek güvenli alış veriş.</p>
        </div>
        <div>
          <h3>Hızlı Kargo</h3>
          <p>Hızlı kargo ile ihtiyaçlarına en kısa sürede ulaş.</p>
        </div>
        <div>
          <h3>Kolay İade</h3>
          <p>Satın aldığın ürünü kolay iade edebilirsin.</p>
        </div>
        <div>
          <h3>Mobil Uygulama</h3>
          <p>Mobil uygulama ile Pazarama cebinde.</p>
        </div>
      </div>
    </div>

    <div class="footer__lower">
      <div class="container footer__lower-grid">
        <div class="footer__cols">
          <section class="footer__col">
            <p class="footer__col-title">Pazarama</p>
            <ul>
              <li><NuxtLink to="/hakkimizda">Hakkımızda</NuxtLink></li>
              <li><NuxtLink to="/basinda-biz">Basında Biz</NuxtLink></li>
              <li><NuxtLink to="/islem-rehberi">İşlem Rehberi</NuxtLink></li>
              <li><NuxtLink to="/iletisim">İletişim</NuxtLink></li>
              <li><NuxtLink to="/blog">Pazarama Blog</NuxtLink></li>
              <li><NuxtLink to="/hesabim/taleplerim">Satıcı Sorularım & Taleplerim</NuxtLink></li>
              <li><NuxtLink to="/hesabim/dijital-asistan">Dijital Asistan</NuxtLink></li>
              <li><a href="https://e-sirket.mkk.com.tr/esir/Dashboard.jsp#/sirketbilgileri/20567" rel="noreferrer">Bilgi Toplumu Hizmetleri</a></li>
            </ul>
          </section>
          <section class="footer__col">
            <p class="footer__col-title">Yardım</p>
            <ul>
              <li><NuxtLink to="/sss">Sıkça sorulan sorular</NuxtLink></li>
              <li><NuxtLink to="/gizlilik">Kişisel Verilerin Korunması</NuxtLink></li>
              <li><NuxtLink to="/mesafeli-satis-sozlesmesi">Mesafeli Satış Sözleşmesi</NuxtLink></li>
              <li><NuxtLink to="/kampanya-kupon-kullanimlari">Kampanya Kupon Kullanımları</NuxtLink></li>
              <li><NuxtLink to="/guvenlik-ipuclari">Güvenlik İpuçları</NuxtLink></li>
              <li><NuxtLink to="/iade">Ürünümü Nasıl İade Edebilirim?</NuxtLink></li>
              <li><NuxtLink to="/kullanim-kosullari">Kullanım koşulları</NuxtLink></li>
              <li><NuxtLink to="/cerez-politikasi">Çerez Politikası</NuxtLink></li>
              <li><NuxtLink to="/ihlal">İhlal Bildirimi</NuxtLink></li>
            </ul>
          </section>
          <section class="footer__col">
            <p class="footer__col-title">Ürün</p>
            <ul>
              <li><NuxtLink to="/urun-guvenligi">Ürün Güvenliği</NuxtLink></li>
              <li><NuxtLink to="/urun-kurulum-rehberi">Ürün Kurulum Rehberi</NuxtLink></li>
              <li><NuxtLink to="/urun-geri-cekme-bilgilendirmeleri">Ürün Geri Çekme Bilgilendirmeleri</NuxtLink></li>
              <li><NuxtLink to="/markalar">Tüm Markalar</NuxtLink></li>
              <li><NuxtLink to="/hesabim">Profilim</NuxtLink></li>
              <li><NuxtLink to="/hesabim/siparislerim">Siparişlerim</NuxtLink></li>
              <li><NuxtLink to="/sepet">Sepetim</NuxtLink></li>
            </ul>
          </section>
        </div>
        <aside class="footer__aside">
          <NuxtLink class="footer__seller-btn footer__seller-btn--secondary" to="/satis-yapin">Satış Yapın</NuxtLink>
          <NuxtLink class="footer__seller-btn footer__seller-btn--primary" to="/kayit">Hesap oluştur</NuxtLink>
          <div class="footer__aside-box">
            <p class="footer__aside-label">Destek</p>
            <NuxtLink class="footer__aside-btn" to="/iletisim">Bize yazın</NuxtLink>
          </div>
        </aside>
      </div>
      <div class="container footer__legal">
        <span>© Pazarama. Eğitim amaçlı ön yüz. Gerçek satış yapılmaz.</span>
        <span class="footer__legal-links">
          <NuxtLink to="/gizlilik#uyelik-sozlesmesi">Üyelik Sözleşmesi</NuxtLink>
          <NuxtLink to="/gizlilik#gizlilik-politikasi">Gizlilik Politikası</NuxtLink>
          <NuxtLink to="/cerez-politikasi">Çerez Politikası</NuxtLink>
          <a href="mailto:urunguvenligi@pazarama.com">Ürün güvenliği</a>
          <a href="https://etbis.ticaret.gov.tr/tr/SiteSorgulamaSonuc?siteId=51c4f427-4720-4f4b-97b7-3ef88d47dd6f" rel="noreferrer">ETBİS</a>
          <a href="https://www.facebook.com/pazaramaco" rel="noreferrer">Facebook</a>
          <a href="https://www.instagram.com/pazarama" rel="noreferrer">Instagram</a>
          <a href="https://www.linkedin.com/company/pazarama" rel="noreferrer">LinkedIn</a>
          <a href="https://play.google.com/store/apps/details?id=tr.com.topkapidanismanlik.pazarama.app&gl=TR" rel="noreferrer">Google Play</a>
          <a href="https://apps.apple.com/tr/app/pazarama/id1641102585" rel="noreferrer">App Store</a>
          <a href="https://appgallery.huawei.com/app/C106756291" rel="noreferrer">Huawei App Gallery</a>
        </span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { margin-top: 32px; }
.footer__seo { background: #f7f7f9; padding: 28px 0; }
.footer__popular {
  display: grid;
  gap: 24px;
}
.footer__popular-col h2 {
  margin: 0 0 10px;
  font-size: 14px;
}
.footer__popular-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
}
.footer__popular-links a {
  color: #6b6c7a;
  font-size: 13px;
}
.footer__trust {
  display: grid;
  gap: 16px;
  margin-top: 24px;
}
.footer__trust h3 { margin: 0 0 4px; font-size: 14px; }
.footer__trust p { margin: 0; color: #6b6c7a; font-size: 13px; }
.footer__lower { background: #fff; padding: 28px 0 20px; border-top: 1px solid #ececf1; }
.footer__lower-grid { display: grid; gap: 24px; }
.footer__cols { display: grid; gap: 18px; }
.footer__col-title { margin: 0 0 8px; font-size: 14px; font-weight: 700; }
.footer__col ul { list-style: none; margin: 0; padding: 0; }
.footer__col a { display: block; color: #6b6c7a; font-size: 13px; margin-top: 6px; }
.footer__aside { display: grid; gap: 10px; align-content: start; }
.footer__seller-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
}
.footer__seller-btn--secondary {
  background: #eef1f8;
  color: #1d3a8a;
  border: 1px solid #d5dced;
}
.footer__seller-btn--primary { background: #e91e8c; color: #fff; }
.footer__aside-box {
  padding: 14px;
  border-radius: 10px;
  background: #f6f2fb;
  display: grid;
  gap: 8px;
}
.footer__aside-label { margin: 0; font-size: 13px; font-weight: 700; }
.footer__aside-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  border-radius: 8px;
  border: 1px solid #d8d8e0;
  background: #fff;
  font-size: 13px;
  font-weight: 600;
}
.footer__legal {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #ececf1;
  color: #6b6c7a;
  font-size: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  justify-content: space-between;
}
.footer__legal-links { display: flex; flex-wrap: wrap; gap: 12px; }
.footer__legal-links a { color: #6b6c7a; }
@media (min-width: 768px) {
  .footer__popular { grid-template-columns: 1fr 1fr; }
  .footer__trust { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .footer__cols { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 1100px) {
  .footer__popular { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .footer__lower-grid { grid-template-columns: 1fr 240px; }
}
</style>
