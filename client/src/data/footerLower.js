/** Live lower footer (below SEO + trust pills) — CDP scrape 2026-11-13. */

function page(path) {
  // Prefer existing CMS routes when we have them
  const map = {
    '/iletisim': '/sayfa/iletisim',
    '/mesafeli-satis-sozlesmesi': '/sayfa/mesafeli-satis-sozlesmesi',
    '/kisisel-verilerin-korunmasi#uyelik-sozlesmesi': '/sayfa/kvkk',
    '/kisisel-verilerin-korunmasi#gizlilik-politikasi': '/sayfa/gizlilik-politikasi',
    '/cerez-politikasi': '/sayfa/cerez-politikasi',
  }
  return map[path] || path
}

export const footerLowerColumns = [
  {
    key: 'pazarama',
    title: 'Pazarama.com',
    links: [
      { name: 'Hakkımızda', href: page('/hakkimizda') },
      { name: 'Basında Biz', href: page('/basinda-biz') },
      { name: 'İşlem Rehberi', href: page('/islem-rehberi') },
      { name: 'İletişim', href: page('/iletisim') },
      { name: 'Pazarama Blog', href: '/blog', external: false },
      { name: 'Satıcı Sorularım & Taleplerim', href: '/hesabim/taleplerim' },
      {
        name: 'Bilgi Toplumu Hizmetleri',
        href: 'https://e-sirket.mkk.com.tr/esir/Dashboard.jsp#/sirketbilgileri/20567',
        external: true,
      },
      { name: 'Kişisel Verilerin Korunması', href: page('/kisisel-verilerin-korunmasi#uyelik-sozlesmesi') },
      { name: 'Mesafeli Satış Sözleşmesi', href: page('/mesafeli-satis-sozlesmesi') },
      { name: 'Sıkça Sorulan Sorular', href: page('/sikca-sorulan-sorular') },
      { name: 'Kampanya Kupon Kullanımları', href: page('/kampanya-kupon-kullanimlari') },
      { name: 'Güvenlik İpuçları', href: page('/guvenlik-ipuclari') },
      { name: 'Ürün Güvenliği', href: page('/urun-guvenligi') },
      { name: 'Ürün Kurulum Rehberi', href: page('/urun-kurulum-rehberi') },
      { name: 'Ürünümü Nasıl İade Edebilirim?', href: page('/urunumu-nasil-iade-edebilirim') },
      { name: 'Ürün Geri Çekme Bilgilendirmeleri', href: page('/urun-geri-cekme-bilgilendirmeleri') },
    ],
  },
  {
    key: 'trend',
    title: 'Trend Markalar',
    links: [
      { name: 'Samsung', href: '/samsung' },
      { name: 'Apple', href: '/apple' },
      { name: 'Xiaomi', href: '/xiaomi' },
      { name: 'Philips', href: '/philips' },
      { name: 'Boyner', href: '/magaza/boyner' },
      { name: 'Mavi', href: '/mavi' },
      { name: 'Hotiç', href: '/hotic' },
      { name: 'Loreal', href: '/magaza/loreal' },
      { name: 'Avon', href: '/avon' },
      { name: 'Eti', href: '/eti' },
      { name: 'Sütaş', href: '/sutas' },
      { name: 'Adidas', href: '/adidas' },
      { name: 'Nike', href: '/nike' },
      { name: 'Ebebek', href: '/magaza/ebebek' },
      { name: 'Sleepy', href: '/sleepy' },
      { name: 'Tüm Markalar', href: '/markalar' },
    ],
  },
  {
    key: 'kategoriler',
    title: 'Kategoriler',
    links: [
      { name: 'Elektronik', href: '/elektronik-k-K04' },
      { name: 'Ev, Yaşam, Yapı Market', href: '/ev-yasam-yapi-market-k-K05' },
      { name: 'Anne Bebek', href: '/anne-bebek-k-K01' },
      { name: 'Cep Telefonu ve Aksesuar', href: '/cep-telefonu-ve-aksesuar-k-K03' },
      { name: 'Ayakkabı, Çanta', href: '/ayakkabi-canta-ve-aksesuar-k-K02' },
      { name: 'Kitap, Kırtasiye, Hobi, Oyuncak', href: '/kitap-kirtasiye-hobi-oyuncak-k-K06' },
      { name: 'Kişisel Bakım ve Kozmetik', href: '/kisisel-bakim-ve-kozmetik-k-K07' },
      { name: 'Moda', href: '/moda-k-K08' },
      { name: 'Otomobil, Motosiklet', href: '/otomobil-motosiklet-ve-aksesuarlari-k-K12' },
      { name: 'Oyun, Konsol ve Dijital Servisler', href: '/oyun-konsol-ve-dijital-servisler-k-K09' },
      { name: 'Spor ve Outdoor', href: '/spor-ve-outdoor-k-K10' },
      { name: 'Süpermarket', href: '/supermarket-k-K11' },
      { name: 'Pet Shop', href: '/pet-shop-k-K11228' },
    ],
  },
  {
    key: 'odemeler',
    title: 'Ödemeler',
    links: [
      { name: 'Kredi Kartı/Banka Kartı ile Öde', href: null },
      { name: 'MaxiPuan ile Öde', href: null },
      { name: 'MaxiMil ile Öde', href: null },
      { name: 'Bonus ile Öde', href: null },
      { name: 'Shop&Fly ile Öde', href: null },
      { name: 'World Puan ile Öde', href: null },
      { name: 'Axess Puan ile Öde', href: null },
      { name: 'Bankkart Lira ile Öde', href: null },
      { name: 'ParafPara ile Öde', href: null },
      { name: 'Hediye Puan Pluxee ile Öde', href: '/kampanya/hediye-puan-pluxee-ile-ode' },
      { name: 'Hemen Al Sonra Öde', href: null },
    ],
  },
]

export const footerSellerCtas = [
  {
    name: 'Satıcı Portalı Girişi',
    href: 'https://isortagim.pazarama.com/',
    variant: 'secondary',
    external: true,
  },
  {
    name: 'Satıcı Olmak İstiyorum',
    href: 'https://isortagim.pazarama.com/auth/seller-application',
    variant: 'primary',
    external: true,
  },
]

export const footerSideActions = [
  { name: 'İhlal Bildirimi', href: '/ihlal' },
  { name: 'Pazarama Blog', href: '/blog' },
]

export const footerSafetyEmail = 'urunguvenligi@pazarama.com'

export const footerSocial = [
  { name: 'Facebook', href: 'https://www.facebook.com/pazaramaco' },
  { name: 'Instagram', href: 'https://www.instagram.com/pazarama' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/pazarama' },
]

export const footerAppLinks = [
  {
    name: 'Google Play',
    href: 'https://play.google.com/store/apps/details?id=tr.com.topkapidanismanlik.pazarama.app&gl=TR',
  },
  {
    name: 'App Store',
    href: 'https://apps.apple.com/tr/app/pazarama/id1641102585',
  },
  {
    name: 'AppGallery',
    href: 'https://appgallery.huawei.com/app/C106756291',
  },
]

export const footerTrustBadges = [
  {
    alt: 'Pazarama ETBIS',
    src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-etbis.1032dd74b8570389.png',
  },
  {
    alt: 'Pazarama Güven Damgası',
    src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-trust-stamp.0bc1230146dcc61a.png',
  },
]

export const footerPaymentLogos = [
  { alt: 'Maximum', src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-maximum-logo.b9eef8a3cc714ebc.png' },
  { alt: 'Garanti Bonus', src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-garanti-bonus-logo.39dafb66d1535be6.png' },
  { alt: 'QNB', src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-qnb-logo.1b8cf10be381e629.png' },
  { alt: 'Ziraat Bank Kart', src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-ziraat-bank-kart-logo.b02067ccfa8307b3.png' },
  { alt: 'Vakıf Bank World', src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-vakif-bank-world-logo.505bdca00c1fc4ce.png' },
  { alt: 'Axess', src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-axess-logo.7cd7cd42c06b8a55.png' },
  { alt: 'Paraf', src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-paraf-logo.72f5428dae7f75d0.png' },
  { alt: 'Yapı Kredi World', src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-yapi-kredi-world-logo.bd370c3a16922300.png' },
  { alt: 'Sağlam Kart', src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-saglam-kart-logo.3b522c3f66da6285.png' },
  { alt: 'Haso', src: 'https://img.pzrmcdn.com/asset/_pzweb/img/pz-haso-logo.7788afdfbdd0620b.png' },
]

export const footerLegalLinks = [
  { name: 'Üyelik Sözleşmesi', href: '/sayfa/kvkk' },
  { name: 'Gizlilik Politikası', href: '/sayfa/gizlilik-politikasi' },
  { name: 'Çerez Politikası', href: '/sayfa/cerez-politikasi' },
]

export const footerCopyright =
  '© Copyright 2026 Topkapı Danışmanlık Elektronik Hiz. Paz. Tic. A.Ş. Her hakkı saklıdır.'
