export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  ssr: true,
  devServer: {
    port: 3000,
    host: '0.0.0.0',
  },
  typescript: {
    strict: true,
    typeCheck: true,
  },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],
  components: [
    { path: '~/components/atoms', pathPrefix: false },
    { path: '~/components/molecules', pathPrefix: false },
    { path: '~/components/organisms', pathPrefix: false },
  ],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001',
      firebaseApiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || '',
    },
  },
  routeRules: {
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/urun/**': { ssr: true },
    '/arama': { ssr: true },
    '/marka/**': { ssr: true },
    '/magaza/**': { ssr: true },
    '/kampanyalar': { ssr: true },
    '/kampanya/**': { ssr: true },
    '/hakkimizda': { prerender: true },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/gizlilik': { prerender: true },
    '/iade': { prerender: true },
    '/kullanim-kosullari': { prerender: true },
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/siparis/**': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifre-sifirla': { ssr: false },
    '/hesabim': { ssr: false },
    '/hesabim/**': { ssr: false },
  },
  nitro: {
    prerender: {
      crawlLinks: false,
      routes: ['/hakkimizda', '/sss', '/iletisim', '/gizlilik', '/iade', '/kullanim-kosullari'],
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'Pazar Clone',
      meta: [
        { name: 'description', content: 'Eğitim amaçlı e-ticaret ön yüz klonu.' },
      ],
    },
  },
})
