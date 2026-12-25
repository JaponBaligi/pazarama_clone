<script setup lang="ts">
import type { SuggestionResponse } from '~/types/api'
import megaMenuLive from '~/data/megaMenu.live.json'
import { liveMegaKeyByCategory } from '~/utils/liveRoutes'

interface MegaLink {
  name: string
  to: string
}

interface MegaGroup {
  title: string
  to: string
  links: MegaLink[]
}

const megaTree = megaMenuLive.tree as Record<string, MegaGroup[][]>

const megaIconBySlug: Record<string, string> = {
  elektronik: '/images/mega-icons/elektronik.png',
  'ev-yasam': '/images/mega-icons/ev-yasam.png',
  'anne-bebek': '/images/mega-icons/anne-bebek.png',
  'cep-telefonu': '/images/mega-icons/cep-telefonu.png',
  ayakkabi: '/images/mega-icons/ayakkabi.png',
  kitap: '/images/mega-icons/kitap.png',
  kozmetik: '/images/mega-icons/kozmetik.png',
  moda: '/images/mega-icons/moda.png',
  otomotiv: '/images/mega-icons/otomotiv.png',
  spor: '/images/mega-icons/spor.png',
  supermarket: '/images/mega-icons/supermarket.png',
}

const megaBrands = [
  { name: 'Gürgençler Apple', to: '/magaza/gurgencler-apple', img: '/images/mega-brands/gurgencler-apple.png' },
  { name: 'Karaca', to: '/magaza/karaca', img: '/images/mega-brands/karaca.png' },
  { name: 'Faber Castell', to: '/arama?q=Faber%20Castell', img: '/images/mega-brands/faber-castell.png' },
]

const catalog = useCatalogStore()
const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
const router = useRouter()
const route = useRoute()
const q = ref('')
const suggestions = ref<string[]>([])
const debouncedQ = useDebounce(q, 250)
const catsOpen = ref(false)
const megaSlug = ref('')
const isFixed = ref(false)
const chromeHeight = ref(136)
const adEl = ref<HTMLElement | null>(null)
const chromeEl = ref<HTMLElement | null>(null)
let miniCartTimer: ReturnType<typeof setTimeout> | null = null

const megaCategory = computed(() => catalog.categories.find((item) => item.slug === megaSlug.value) || catalog.categories[0] || null)
const megaColumns = computed(() => megaTree[liveMegaKeyByCategory[megaSlug.value] || megaSlug.value] || [])
const isCartPage = computed(() => route.path === '/sepet')

watch(() => route.fullPath, () => {
  suggestions.value = []
  catsOpen.value = false
})

if (!catalog.categories.length) {
  catalog.categories = await useApi().get('/api/categories')
}
if (!catalog.brands.length) {
  catalog.brands = await useApi().get('/api/brands')
}
if (!megaSlug.value && catalog.categories[0]) megaSlug.value = catalog.categories[0].slug

watch(debouncedQ, async (value) => {
  const term = value.trim()
  if (term.length < 2) {
    suggestions.value = []
    return
  }
  try {
    const result = await useApi().get<SuggestionResponse>(`/api/suggestions?q=${encodeURIComponent(term)}`)
    suggestions.value = result.items
  } catch {
    suggestions.value = []
  }
})

function openPoints() {
  if (auth.isLoggedIn) {
    router.push('/hesabim/puanlarim')
    return
  }
  ui.guestPointsOpen = true
}

function openCoupons() {
  if (auth.isLoggedIn) {
    router.push('/hesabim/kuponlarim')
    return
  }
  ui.guestCouponsOpen = true
}

function search() {
  suggestions.value = []
  router.push({ path: '/arama', query: { q: q.value } })
}

function pick(value: string) {
  q.value = value
  search()
}

function openMega(slug: string) {
  megaSlug.value = slug
  catsOpen.value = true
}

function closeMega() {
  catsOpen.value = false
}

function openMiniCart() {
  if (miniCartTimer) {
    clearTimeout(miniCartTimer)
    miniCartTimer = null
  }
  ui.miniCartOpen = true
}

function scheduleCloseMiniCart() {
  if (miniCartTimer) clearTimeout(miniCartTimer)
  miniCartTimer = setTimeout(() => {
    ui.miniCartOpen = false
    miniCartTimer = null
  }, 120)
}

function measureChrome() {
  if (chromeEl.value && !isFixed.value) {
    chromeHeight.value = Math.round(chromeEl.value.getBoundingClientRect().height) || 136
  }
}

function onScroll() {
  const y = window.scrollY || document.documentElement.scrollTop || 0
  const adH = adEl.value?.offsetHeight || 0
  if (!isFixed.value && y > adH) {
    measureChrome()
    isFixed.value = true
  } else if (isFixed.value && y <= 4) {
    isFixed.value = false
    catsOpen.value = false
  }
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMega()
}

onMounted(() => {
  measureChrome()
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', measureChrome, { passive: true })
  window.addEventListener('keydown', onKey)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', measureChrome)
  window.removeEventListener('keydown', onKey)
  if (miniCartTimer) clearTimeout(miniCartTimer)
})
</script>

<template>
  <header class="header" :class="{ 'header--cart': isCartPage }">
    <div v-if="!isCartPage" ref="adEl" class="header__ad-wrap">
      <NuxtLink class="header__ad" to="/kampanyalar" aria-label="İlk alışverişe özel kupon">
        <img src="/images/top-banner.png" alt="Pazarama Ads" width="1000" height="72">
      </NuxtLink>
    </div>

    <div ref="chromeEl" class="header__chrome" :class="{ 'header__chrome--fixed': isFixed }">
      <div class="header__top">
        <div class="container header__top-inner">
          <div class="header__brand">
            <button class="header__menu" type="button" aria-label="Menü" @click="ui.mobileMenuOpen = true">
              <BaseIcon name="menu" />
            </button>
            <NuxtLink class="logo" to="/" aria-label="Pazarama ana sayfa">
              <img src="/images/logo.svg" alt="Pazarama" width="190" height="29" />
            </NuxtLink>
            <NuxtLink class="header__deal" to="/pazarama-plus">
              <span class="header__deal-text">Plus'ı Keşfet</span>
              <span class="header__yeni">YENİ</span>
            </NuxtLink>
          </div>
          <nav class="header__util-links" aria-label="Kısayollar">
            <NuxtLink class="header__util-link" to="/sss">S.S.S</NuxtLink>
            <NuxtLink class="header__util-link" to="/iade">İade Süreci</NuxtLink>
            <NuxtLink class="header__util-link" to="/hesabim/siparislerim">Siparişlerim</NuxtLink>
            <NuxtLink class="header__util-link" to="/firsatlar">
              <svg class="header__util-ico header__util-ico--firsat" viewBox="0 0 15 16" width="18" height="18" aria-hidden="true">
                <path fill="#8A8A94" d="M8.877 1.006a2.118 2.118 0 00-2.748 0l-.951.811a.706.706 0 01-.402.167l-1.246.099a2.118 2.118 0 00-1.944 1.943l-.098 1.247a.706.706 0 01-.168.402l-.81.951a2.118 2.118 0 000 2.748l.81.952a.706.706 0 01.167.402l.1 1.246a2.118 2.118 0 001.943 1.943l1.246.1c.148.011.29.07.402.167l.951.81a2.118 2.118 0 002.748 0l.952-.81a.706.706 0 01.403-.167l1.246-.1a2.118 2.118 0 001.943-1.943l.099-1.246a.705.705 0 01.167-.402l.81-.952a2.118 2.118 0 000-2.748l-.81-.951a.706.706 0 01-.167-.403l-.099-1.246a2.118 2.118 0 00-1.943-1.943l-1.247-.1a.706.706 0 01-.402-.166l-.952-.811zM9.5 5.004l1 .999-4.993 4.993-1-.999L9.5 5.005zM6.255 6.753A1.06 1.06 0 114.731 5.28a1.06 1.06 0 011.524 1.472zm2.497 3.994a1.058 1.058 0 111.497-1.497 1.059 1.059 0 01-1.497 1.497" />
              </svg>
              Fırsatlar
            </NuxtLink>
            <NuxtLink class="header__util-link" to="/satis-yapin">
              <svg class="header__util-ico header__util-ico--satis" viewBox="0 0 15 15" width="18" height="18" aria-hidden="true">
                <path fill="#FFA908" d="M13.081 6l.932-1.887a.394.394 0 00-.328-.569l-2.098-.136-.133-2.098a.396.396 0 00-.57-.329l-1.879.932L7.83.165a.41.41 0 00-.657 0l-1.164 1.75L4.13.983a.395.395 0 00-.569.329l-.143 2.096-2.099.136a.395.395 0 00-.328.569l.931 1.885L.176 7.165a.395.395 0 000 .657l1.75 1.164-.936 1.889a.394.394 0 00.328.569l2.098.135.135 2.1a.394.394 0 00.57.328l1.885-.932 1.163 1.75a.395.395 0 00.657 0l1.164-1.75 1.885.932a.398.398 0 00.511-.146.395.395 0 00.06-.183l.134-2.098 2.098-.136a.395.395 0 00.329-.57l-.932-1.88 1.75-1.164a.395.395 0 000-.657l-1.75-1.164.006-.01z" />
                <path fill="#0137F3" d="M10.69 6.642l.532-1.078a.226.226 0 00-.187-.324l-1.2-.078-.075-1.2a.226.226 0 00-.325-.187l-1.074.533-.672-1a.234.234 0 00-.375 0l-.665 1-1.074-.532a.226.226 0 00-.326.188l-.082 1.198-1.199.077a.226.226 0 00-.188.325l.533 1.078-.998.666a.226.226 0 000 .376l1 .665-.535 1.08a.225.225 0 00.188.324l1.199.078.077 1.2a.226.226 0 00.325.187l1.078-.533.665 1a.226.226 0 00.375 0l.665-1 1.077.533a.228.228 0 00.292-.083.226.226 0 00.034-.105l.077-1.199 1.2-.078a.226.226 0 00.187-.325l-.533-1.074 1-.665a.226.226 0 000-.376l-1-.665.004-.006z" />
              </svg>
              Satış Yapın!
            </NuxtLink>
            <NuxtLink class="header__util-link" to="/fullfilment">Pazarama Fullfilment</NuxtLink>
            <NuxtLink class="header__util-link header__util-link--accent" to="/firsatlar/l-pazarama-destek-ol">
              <svg class="header__util-ico header__util-ico--destek" viewBox="0 0 20 19" width="17" height="17" aria-hidden="true">
                <g clip-path="url(#header-destek-clip)">
                  <path fill="#063FE9" d="M20 9.864c-.005.75-.137 1.144-.489 1.666-.526.713-1.637 2.063-4.002 4.95-.727.885-.234 1.673-.615 1.673h-4.258c-.27 0-.155-.29.077-2.171.325-2.307 1.154-3.597 1.934-4.354a6.218 6.218 0 011.005-.648c1.295-.704 2.585-3.16 3.614-2.868a.648.648 0 01.429.41c.14.414.017.406-2.875 4.14-.26.338.251.735.512.395l2.767-3.58c.47-.637.285-1.37-.227-1.77l.16-.892c-.835-2.643.467-3.748 1.087-3.267.158.124.148.026.63 1.922.157.617.236 1.254.239 1.89l.007 2.497.005.007zM0 9.864c.005.75.136 1.144.488 1.666.527.713 1.637 2.063 4.002 4.95.728.885.235 1.673.615 1.673h4.258c.27 0 .156-.29-.076-2.171-.326-2.307-1.154-3.597-1.934-4.354a6.215 6.215 0 00-1.005-.648c-1.295-.704-2.585-3.16-3.615-2.868a.648.648 0 00-.428.41c-.141.414-.017.406 2.875 4.14.26.338-.252.735-.513.395L1.9 9.477c-.469-.637-.284-1.37.228-1.77l-.16-.892C2.802 4.172 1.5 3.067.88 3.548c-.158.124-.149.026-.63 1.922a7.49 7.49 0 00-.244 1.895L0 9.862v.002z" />
                  <path fill="#FF008B" d="M10 2.2C10.946.956 12.47.446 13.832 1.06c1.728.778 2.652 3.114 1.798 5.11-.718 1.675-3.258 3.176-5.63 5.505-2.37-2.33-4.909-3.83-5.627-5.505-.857-1.996.067-4.332 1.795-5.11C7.528.446 9.055.956 10 2.2z" />
                </g>
                <defs>
                  <clipPath id="header-destek-clip">
                    <path fill="#fff" transform="translate(0 .8)" d="M0 0h20v17.353H0z" />
                  </clipPath>
                </defs>
              </svg>
              Destek Ol
            </NuxtLink>
            <NuxtLink class="header__util-link header__util-link--accent" to="/hesabim/favoriler">
              <svg class="header__util-ico header__util-ico--heart" viewBox="0 0 24 22" width="18" height="16.5" aria-hidden="true">
                <path fill="currentColor" d="M17 .8c-1.9 0-3.7.9-5 2.3C10.8 1.6 9 .8 7 .8 3.7.7 1 3.4 1 6.7v.2c0 4.2 3.7 7.6 9.4 12.8l1.6 1.4 1.6-1.4C19.3 14.4 23 11 23 6.8c.1-3.3-2.6-6-5.9-6.1 0 .1-.1.1-.1.1z" />
                <path fill="currentColor" d="M12 21.7l-2.2-2C4.2 14.5.5 11.1.5 6.8v-.2c0-1.7.7-3.4 2-4.6C3.7.8 5.4.1 7.1.2 9 .2 10.7 1 12 2.3 13.3 1 15.1.2 16.9.2h.2c3.6.1 6.4 3 6.4 6.6 0 4.4-3.7 7.8-9.3 12.9l-2.2 2zM7 1.3c-1.4 0-2.8.6-3.8 1.6S1.6 5.3 1.5 6.8V7c0 3.9 3.6 7.2 9 12.2l1.5 1.4 1.5-1.3c5.4-5 9-8.3 9-12.2.1-3-2.4-5.5-5.4-5.6h-.2c-1.8 0-3.4.8-4.6 2.1l-.3.3-.4-.5C10.5 2 8.8 1.3 7 1.3z" />
              </svg>
              Favorilerim
            </NuxtLink>
            <NuxtLink class="header__plus-pill" to="/pazarama-plus" aria-label="Pazarama Plus Link">
              <span>Pazarama Plus</span>
            </NuxtLink>
          </nav>
        </div>
      </div>

      <div class="header__main">
        <div class="container header__main-inner">
          <SearchBar v-model="q" :suggestions="suggestions" @submit="search" @pick="pick" />
          <nav class="header__actions">
            <button class="header__points" type="button" @click="openPoints">
              <span class="header__points-logo">
                <ClientOnly>
                  <PointsLottie />
                </ClientOnly>
              </span>
              <span class="header__points-cta">
                <span>Puanlarını Aktar</span>
                <svg class="header__points-chevron" viewBox="0 0 21 22" width="9" height="9.43" aria-hidden="true">
                  <path fill="currentColor" d="M13.475 9.144L9.459 5.131A.875.875 0 008.225 6.37l4.013 4.013a.875.875 0 010 1.237l-4.013 4.013a.875.875 0 101.238 1.237l4.012-4.013a2.625 2.625 0 000-3.712z" />
                </svg>
              </span>
            </button>
            <button class="header__kupon" type="button" aria-label="Kuponlarım" @click="openCoupons">
              <span class="header__kupon-frame">
                <span class="header__kupon-pad">
                  <span class="header__kupon-face">
                    <svg class="header__kupon-ico" viewBox="0 0 21 16" width="18" height="18" aria-hidden="true">
                      <path d="M19.5 1.75h-18v3l.5.5 2 3-2 3v3h17l.5-2v-1.5L17 9.25l-.5-2 2.5-2 .5-3.5z" fill="#FF008B" fill-opacity=".1" />
                      <path d="M20.5 13V9.667h-.833a1.666 1.666 0 110-3.334h.833V3A2.5 2.5 0 0018 .5H.5v5.833h.833a1.667 1.667 0 010 3.334H.5V15.5H18a2.5 2.5 0 002.5-2.5zM2.167 11.228a3.333 3.333 0 000-6.456V2.167h4.166v2.5H8v-2.5h10a.833.833 0 01.833.833v1.772a3.333 3.333 0 000 6.456V13a.834.834 0 01-.833.833H8v-2.5H6.333v2.5H2.167v-2.605z" fill="#FF008B" />
                      <path d="M8 9.667V6.334H6.333v3.333H8z" fill="#FF008B" />
                    </svg>
                    <span>Kuponlarım</span>
                  </span>
                </span>
              </span>
            </button>
            <AccountMenu />
            <div v-if="!isCartPage" class="header__cart" @mouseenter="openMiniCart" @mouseleave="scheduleCloseMiniCart">
              <NuxtLink class="header__action header__action--cart" to="/sepet">
                <span class="header__cart-icon">
                  <BaseIcon name="cart" />
                  <span v-if="cart.itemCount" class="header__cart-count">{{ cart.itemCount }}</span>
                </span>
                Sepetim
              </NuxtLink>
              <MiniCartDrawer />
            </div>
          </nav>
        </div>
      </div>
    </div>

    <div v-if="isFixed" class="header__chrome-spacer" :style="{ height: `${chromeHeight}px` }" aria-hidden="true" />

    <div v-if="catsOpen" class="header__mega-backdrop" aria-hidden="true" @mouseenter="closeMega" @click="closeMega" />

    <div v-if="!isCartPage" class="header__cats" :class="{ 'header__cats--open': catsOpen }" @mouseleave="closeMega">
      <div class="container header__cats-anchor">
        <div class="header__cats-inner">
          <button
            class="header__cats-toggle"
            type="button"
            :aria-expanded="catsOpen"
            @click="catsOpen ? closeMega() : openMega(megaSlug)"
          >
            <svg class="header__burger" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M20 18a1 1 0 01.117 1.993L20 20H4a1 1 0 01-.117-1.993L4 18h16zm0-7a1 1 0 010 2H4a1 1 0 010-2h16zm0-7a1 1 0 110 2H4a1 1 0 010-2h16z" fill="currentColor" />
            </svg>
            Kategoriler
          </button>
          <div class="header__cats-list">
            <NuxtLink
              v-for="category in catalog.categories"
              :key="category.id"
              class="header__cat"
              :class="[`header__cat--${category.slug}`, { 'header__cat--on': catsOpen && megaSlug === category.slug }]"
              :to="`/kategori/${category.slug}`"
              @mouseenter="openMega(category.slug)"
            >
              {{ category.name }}
            </NuxtLink>
          </div>
        </div>

        <div v-if="catsOpen && megaCategory" class="header__mega">
          <div class="header__mega-panel">
            <ul class="header__mega-left">
              <li
                v-for="category in catalog.categories"
                :key="category.id"
                class="header__mega-left-item"
                :class="{ 'header__mega-left-item--on': megaSlug === category.slug }"
                @mouseenter="openMega(category.slug)"
              >
                <img
                  v-if="megaIconBySlug[category.slug]"
                  class="header__mega-left-icon"
                  :src="megaIconBySlug[category.slug]"
                  :alt="category.name"
                  width="20"
                  height="20"
                >
                <NuxtLink class="header__mega-left-link" :to="`/kategori/${category.slug}`" @click="closeMega">
                  <span>{{ category.name }}</span>
                  <svg class="header__mega-chevron" viewBox="0 0 6 10" width="6" height="12" aria-hidden="true">
                    <path d="M1 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </NuxtLink>
              </li>
            </ul>
            <div class="header__mega-right">
              <div v-if="megaColumns.length" class="header__mega-cols">
                <div v-for="(column, columnIndex) in megaColumns" :key="`${megaSlug}-${columnIndex}`" class="header__mega-col">
                  <div v-for="group in column" :key="group.to + group.title" class="header__mega-group">
                    <h3 class="header__mega-group-title">
                      <NuxtLink :to="group.to" @click="closeMega">{{ group.title }}</NuxtLink>
                    </h3>
                    <ul class="header__mega-group-list">
                      <li v-for="link in group.links" :key="link.to">
                        <NuxtLink class="header__mega-link" :to="link.to" @click="closeMega">{{ link.name }}</NuxtLink>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div v-else class="header__mega-cols">
                <NuxtLink :to="`/kategori/${megaCategory.slug}`" @click="closeMega">Tüm {{ megaCategory.name }} ürünleri</NuxtLink>
              </div>
            </div>
            <aside class="header__mega-rail" aria-label="Popüler Mağazalar">
              <div class="header__mega-brands">
                <NuxtLink
                  v-for="brand in megaBrands"
                  :key="brand.to"
                  class="header__mega-brand"
                  :to="brand.to"
                  :title="brand.name"
                  @click="closeMega"
                >
                  <img :src="brand.img" :alt="brand.name" width="87" height="52">
                </NuxtLink>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header { position: relative; z-index: 50; background: #fff; }
.header__ad-wrap {
  background: transparent;
  border-bottom: 4px solid #0137f3;
  box-sizing: content-box;
  height: 72px;
  display: flex;
  justify-content: center;
}
.header__ad {
  width: min(100%, var(--pz-container));
  height: 72px;
  display: block;
  overflow: hidden;
}
.header__ad img {
  display: block;
  width: 100%;
  height: 72px;
  object-fit: fill;
  object-position: center;
}
.header__ad strong { color: #fff; }
.header__chrome { position: relative; z-index: 50; background: #fff; }
.header__chrome--fixed {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  box-shadow: 0 2px 8px rgba(29, 30, 50, 0.08);
  animation: header-fixed 0.18s ease-out;
}
@keyframes header-fixed {
  from { transform: translateY(-100%); }
  to { transform: translateY(0); }
}
.header__top-inner {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60px;
  min-height: 60px;
  padding-block: 0 8px;
}
.header__brand {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  gap: 4px;
  width: 312px;
  height: 32px;
  margin-top: 20px;
  white-space: nowrap;
}
.logo {
  display: flex;
  align-items: center;
  height: 29px;
}
.logo img {
  display: block;
  width: 190px;
  height: 29px;
}
.header__deal {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  color: #0137f3;
  font-weight: 600;
}
.header__deal-text {
  color: #ff008b;
  font-size: 12px;
  font-weight: 600;
  text-decoration: underline;
  padding: 0 2px;
  line-height: 24px;
}
.header__yeni {
  background: #0137f3;
  color: #fff;
  font-size: 9px;
  font-weight: 600;
  border-radius: 2px;
  padding: 2px 4px;
  margin: 4px;
  line-height: 1;
}
.header__util-links {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1 1 auto;
  width: auto;
  min-width: 0;
  height: 38px;
  margin-left: 176px;
}
.header__util-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding-top: 12px;
  white-space: nowrap;
  color: #8a8a94;
  font-size: 11px;
  font-weight: 600;
  line-height: 15px;
}
.header__util-link--accent { color: #0137f3; }
.header__util-ico {
  flex: 0 0 auto;
  display: block;
}
.header__util-ico--firsat,
.header__util-ico--satis {
  width: 18px;
  height: 18px;
}
.header__util-ico--destek {
  width: 17px;
  height: 17px;
}
.header__util-ico--heart {
  width: 18px;
  height: 16.5px;
}
.header__plus-pill {
  display: inline-flex;
  align-items: center;
  padding-top: 12px;
}
.header__plus-pill span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 1.63rem;
  padding: 0 8px;
  border-radius: 6px;
  background: linear-gradient(to right, #00158c, #471599, #c40da3);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  line-height: 24px;
}
.header__main-inner {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 16px;
}
.header--cart .header__main-inner {
  gap: 16px;
  padding-bottom: 24px;
}
.header--cart .header__points { margin-left: 0; }
.header--cart :deep(.search) { max-width: none; }
.header__actions {
  display: flex;
  align-items: center;
  margin-left: auto;
  flex: 0 0 auto;
}
.header__points {
  width: 100px;
  height: 52px;
  margin-left: 16px;
  padding: 0;
  border: 1px solid #e3e3e5;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: transparent;
  cursor: pointer;
}
.header__points-logo {
  height: 34px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 6px 6px 0 0;
}
.header__points-cta {
  width: 100%;
  height: 16px;
  padding: 0 4px 0 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f1f1f2;
  color: #1d1e32;
  font-size: 10px;
  font-weight: 600;
  line-height: 8px;
  border-radius: 0 0 6px 6px;
}
.header__points-chevron {
  flex: 0 0 auto;
  margin-left: 2px;
  color: #1d1e32;
}
.header__action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #1d1e32;
  height: 50px;
  margin-left: 12px;
  border: 0;
  background: transparent;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
}
.header__kupon {
  margin-left: 16px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}
.header__kupon-frame {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1px solid #e4e4e8;
  border-radius: 8px;
}
.header__kupon-frame::before {
  content: "";
  position: absolute;
  top: 10%;
  width: 10rem;
  height: 10rem;
  transform-origin: top center;
  background: conic-gradient(from 180deg, #ff008b 0deg, #ff008b 300deg);
  animation: kupon-rotate 3s linear infinite forwards;
  z-index: 0;
}
.header__kupon-pad {
  position: relative;
  z-index: 1;
  display: block;
  padding: 1px;
  border-radius: 6px;
}
.header__kupon-face {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2.9rem;
  padding: 0 8px;
  border-radius: 6px;
  background: #fff;
  color: #8a8a94;
  font-size: 12px;
  font-weight: 600;
  line-height: 24px;
  white-space: nowrap;
}
.header__kupon-ico {
  display: block;
  width: 18px;
  height: 18px;
  flex: 0 0 auto;
}
.header__kupon-face span {
  margin-left: 4px;
}
@keyframes kupon-rotate {
  0% { transform: rotate(1turn); }
  to { transform: rotate(0); }
}
.header__action--login,
.header__action--cart {
  height: 48px;
  padding: 0 12px;
  border-radius: 6px;
  background: #f2f4f6;
  color: #555665;
}
.header__cart {
  position: relative;
  margin-left: 12px;
}
.header__action--cart {
  margin-left: 0;
  padding-right: 16px;
}
.header__cart:has(.header__cart-count) .header__action--cart {
  gap: 20px;
  background: transparent;
  color: #ff008b;
  border: 1px solid #e4e4e8;
}
.header__cart-icon {
  position: relative;
  display: inline-flex;
}
.header__cart-count {
  position: absolute;
  top: 0;
  right: -18px;
  background: #ff008b;
  color: #fff;
  border-radius: 9999px;
  font-size: 10px;
  font-weight: 600;
  line-height: 10px;
  min-width: 16px;
  height: 16px;
  padding: 2px 4px;
  display: grid;
  place-items: center;
}
.header__cats {
  border-bottom: 1px solid #d6d6dc;
  background: #fff;
  position: relative;
  z-index: 45;
}
.header__cats-anchor { position: relative; }
.header__cats-inner {
  display: flex;
  align-items: center;
  min-height: 79px;
}
.header__cats-toggle {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 4px;
  border: 0;
  background: transparent;
  color: #555665;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
  cursor: pointer;
  padding: 10px 10px 15px 0;
}
.header__burger {
  display: block;
  width: 24px;
  height: 24px;
  flex: 0 0 auto;
}
.header__cats-list {
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
}
.header__cat {
  flex: 0 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  color: #4a4a53;
  text-align: center;
  padding: 10px 10px 15px;
  border-left: 1px solid #e4e4e8;
  white-space: normal;
}
.header__cat--elektronik { max-width: 85px; }
.header__cat--ev-yasam { max-width: 89px; }
.header__cat--anne-bebek { max-width: 60px; }
.header__cat--cep-telefonu { max-width: 98px; }
.header__cat--ayakkabi { max-width: 82px; }
.header__cat--kitap { max-width: 114px; }
.header__cat--kozmetik { max-width: 98px; }
.header__cat--moda { max-width: 57px; }
.header__cat--otomotiv { max-width: 88px; }
.header__cat--oyun-konsol { max-width: 117px; }
.header__cat--spor { max-width: 74px; }
.header__cat--supermarket { max-width: 103px; }
.header__cat--petshop { max-width: 52px; }
.header__cat:hover,
.header__cat--on { color: #0137f3; }
.header__mega {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(100% + 1px);
  background: #fff;
  z-index: 46;
}
.header__mega-panel {
  display: flex;
  flex-wrap: nowrap;
  align-items: stretch;
  min-height: 624px;
  background: #fff;
}
.header__mega-left {
  list-style: none;
  margin: 0;
  padding: 0;
  width: 256px;
  flex: 0 0 256px;
  background: #f2f4f6;
}
.header__mega-left-item {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 12px 20px 12px 10px;
  color: #1d1e32;
}
.header__mega-left-item--on {
  background: #fff;
  color: #002ad0;
}
.header__mega-left-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
  flex: 0 0 auto;
}
.header__mega-left-link {
  flex: 1;
  display: flex;
  align-items: center;
  min-width: 0;
  color: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 24px;
}
.header__mega-left-link span {
  flex: 1;
  min-width: 0;
}
.header__mega-chevron {
  flex: 0 0 auto;
  margin-left: auto;
  color: inherit;
}
.header__mega-right {
  flex: 1;
  min-width: 0;
}
.header__mega-cols {
  display: flex;
  align-items: flex-start;
  padding-left: 4px;
}
.header__mega-col {
  flex: 1;
  min-width: 0;
}
.header__mega-group-title {
  margin: 0;
  padding: 12px 10px 4px 8px;
  font-size: 12px;
  font-weight: 700;
  line-height: 20px;
}
.header__mega-group-title a {
  color: #0137f3;
  font-size: 12px;
  font-weight: 600;
}
.header__mega-group-title a:hover { text-decoration: underline; }
.header__mega-group-list {
  list-style: none;
  margin: 0;
  padding: 0 10px 14px 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.header__mega-link {
  display: block;
  padding-left: 4px;
  color: #000;
  font-size: 11px;
  font-weight: 600;
  line-height: 18px;
}
.header__mega-link:hover {
  color: #002ad0;
  text-decoration: underline;
}
.header__mega-rail {
  width: 320px;
  flex: 0 0 320px;
  padding: 10px 16px 16px;
}
.header__mega-brands {
  display: flex;
  gap: 14px;
}
.header__mega-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 87px;
  height: 56px;
  border: 2px solid #e3e3e5;
  border-radius: 6px;
  overflow: hidden;
  background: #fff;
}
.header__mega-brand img {
  display: block;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
.header__mega-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(29, 30, 50, 0.75);
  z-index: 40;
}
.header__menu { display: none; border: 0; background: transparent; cursor: pointer; }
@media (max-width: 1099px) {
  .header__util-links,
  .header__points,
  .header__kupon,
  .header__cats { display: none; }
  .header__menu { display: inline-flex; }
  .header__main-inner { flex-wrap: wrap; }
  .header__actions { width: 100%; justify-content: flex-end; }
  .header__deal { display: none; }
  .header__brand { width: auto; margin-top: 0; }
  .header__top-inner { height: auto; min-height: 52px; }
}
@media (max-width: 767px) {
  .header__ad { padding-inline: 16px; font-size: 12px; }
  .logo img { width: auto; height: 26px; }
  .header__account { display: none; }
}
</style>
