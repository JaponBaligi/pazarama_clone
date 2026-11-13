import { createRouter, createWebHistory } from 'vue-router'
import { topCategories } from '@/data/navMenus'

const categoryRoutes = topCategories.map((cat) => ({
  path: `/${cat.slug}-k-${cat.liveCode}`,
  name: `cat-${cat.liveCode}`,
  component: () => import('@/components/pages/ProductListPage.vue'),
  props: () => ({ mode: 'category', slug: cat.slug, liveCode: cat.liveCode }),
}))

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/components/pages/HomePage.vue'),
  },
  ...categoryRoutes,
  {
    path: '/:slug(.*)-k-:code([Kk]\\d+)',
    name: 'category-dynamic',
    component: () => import('@/components/pages/ProductListPage.vue'),
    props: (r) => ({ mode: 'category', slug: r.params.slug, liveCode: r.params.code }),
  },
  {
    path: '/firsatlar',
    name: 'deals',
    component: () => import('@/components/pages/ProductListPage.vue'),
    props: { mode: 'deals', slug: '' },
  },
  {
    path: '/firsatlar/:slug',
    name: 'deals-slug',
    component: () => import('@/components/pages/ProductListPage.vue'),
    props: (r) => ({ mode: 'deals', slug: r.params.slug }),
  },
  {
    // Live home/store shelves use singular /firsat/:slug (not only /firsatlar/...)
    path: '/firsat/:slug',
    name: 'firsat-slug',
    component: () => import('@/components/pages/ProductListPage.vue'),
    props: (r) => ({ mode: 'deals', slug: r.params.slug }),
  },
  {
    path: '/arama',
    name: 'search',
    component: () => import('@/components/pages/ProductListPage.vue'),
    props: (r) => ({ mode: 'search', q: r.query.q }),
  },
  {
    path: '/magaza/:slug',
    name: 'seller',
    component: () => import('@/components/pages/ProductListPage.vue'),
    props: (r) => ({ mode: 'seller', slug: r.params.slug }),
  },
  {
    path: '/marka/:slug',
    name: 'brand',
    component: () => import('@/components/pages/ProductListPage.vue'),
    props: (r) => ({ mode: 'brand', slug: r.params.slug }),
  },
  {
    // Live SKUs are alphanumeric (e.g. L000…, KAREGOLD…), not digits-only
    path: '/:slug([\\w-]+)-p-:id([\\w-]+)',
    name: 'product',
    component: () => import('@/components/pages/ProductDetailPage.vue'),
    props: (r) => ({ slug: `${r.params.slug}-p-${r.params.id}` }),
  },
  {
    path: '/sepetim',
    name: 'cart',
    component: () => import('@/components/pages/CartPage.vue'),
  },
  {
    path: '/odeme',
    name: 'checkout',
    component: () => import('@/components/pages/CheckoutPage.vue'),
  },
  {
    path: '/siparis/:orderNumber',
    name: 'order-success',
    component: () => import('@/components/pages/OrderSuccessPage.vue'),
    props: true,
  },
  {
    path: '/giris',
    name: 'login',
    component: () => import('@/components/pages/LoginPage.vue'),
  },
  {
    path: '/kayit',
    name: 'register',
    component: () => import('@/components/pages/RegisterPage.vue'),
  },
  {
    path: '/hesabim',
    name: 'account',
    component: () => import('@/components/pages/AccountPage.vue'),
  },
  {
    path: '/hesabim/siparislerim',
    name: 'orders',
    component: () => import('@/components/pages/OrdersPage.vue'),
  },
  {
    path: '/hesabim/adresler',
    name: 'addresses',
    component: () => import('@/components/pages/AddressesPage.vue'),
  },
  {
    path: '/hesabim/favorilerim',
    name: 'wishlist',
    component: () => import('@/components/pages/WishlistPage.vue'),
  },
  {
    path: '/pazarama-plus',
    name: 'plus',
    component: () => import('@/components/pages/CmsPage.vue'),
    props: { slug: 'pazarama-plus' },
  },
  {
    path: '/sayfa/:slug',
    name: 'cms',
    component: () => import('@/components/pages/CmsPage.vue'),
    props: true,
  },
  {
    // Live payment / promo landing URLs
    path: '/kampanya/:slug',
    name: 'kampanya-slug',
    component: () => import('@/components/pages/CmsPage.vue'),
    props: true,
  },
  {
    // Corporate / help paths that must not fall through to brand hub
    path: '/:slug(blog|ihlal|hakkimizda|basinda-biz|islem-rehberi|sikca-sorulan-sorular|kampanya-kupon-kullanimlari|guvenlik-ipuclari|urun-guvenligi|urun-kurulum-rehberi|urunumu-nasil-iade-edebilirim|urun-geri-cekme-bilgilendirmeleri|markalar)',
    name: 'cms-alias',
    component: () => import('@/components/pages/CmsPage.vue'),
    props: true,
  },
  {
    path: '/:slug',
    name: 'brand-hub',
    component: () => import('@/components/pages/ProductListPage.vue'),
    props: (r) => ({ mode: 'brand', slug: r.params.slug }),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/components/pages/NotFoundPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

const AUTH_PREFIXES = ['/hesabim', '/odeme']

router.beforeEach((to) => {
  if (!AUTH_PREFIXES.some((p) => to.path === p || to.path.startsWith(`${p}/`))) return true
  try {
    if (localStorage.getItem('pz_token')) return true
  } catch {
    /* ignore */
  }
  return { name: 'login', query: { redirect: to.fullPath } }
})

export default router
