<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import SearchBar from '@/components/molecules/SearchBar.vue'
import {
  topCategories,
  utilityLinks,
  megaMenu,
  megaPopularBrands,
  megaPromoBanner,
} from '@/data/navMenus'
import { homeTopBanner } from '@/data/homeChrome'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import logoUrl from '@/assets/pazarama-logo.svg'
import maximumLogoUrl from '@/assets/maximum-logo.png'

const auth = useAuthStore()
const cart = useCartStore()
const catsOpen = ref(false)
const megaSlug = ref(topCategories[0]?.slug || 'elektronik')
const isFixed = ref(false)
const chromeHeight = ref(136)
const adEl = ref(null)
const chromeEl = ref(null)

const megaColumns = computed(() => megaMenu[megaSlug.value] || [])

function openMega(slug) {
  if (slug) megaSlug.value = slug
  catsOpen.value = true
}

function closeMega() {
  catsOpen.value = false
}

function measureChrome() {
  if (chromeEl.value && !isFixed.value) {
    chromeHeight.value = Math.round(chromeEl.value.getBoundingClientRect().height) || 136
  }
}

function onScroll() {
  const y = window.scrollY || document.documentElement.scrollTop || 0
  const adH = adEl.value?.offsetHeight || 76
  // Latch: appear once the ad has scrolled off, stay through up and down,
  // release only when the page is back at the top.
  if (!isFixed.value && y > adH) {
    measureChrome()
    isFixed.value = true
  } else if (isFixed.value && y <= 4) {
    isFixed.value = false
    catsOpen.value = false
  }
}

onMounted(() => {
  auth.fetchMe()
  cart.refresh().catch(() => {})
  nextTick(() => {
    measureChrome()
    onScroll()
  })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', measureChrome, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', measureChrome)
})
</script>

<template>
  <header class="header">
    <div ref="adEl" class="header__ad-wrap">
      <RouterLink class="header__ad" :to="homeTopBanner.to">
        <img :src="homeTopBanner.img" :alt="homeTopBanner.alt" width="2000" height="144" />
      </RouterLink>
    </div>

    <div
      ref="chromeEl"
      class="header__chrome"
      :class="{ 'header__chrome--fixed': isFixed }"
    >
    <div class="header__top">
      <div class="container header__top-inner">
        <div class="header__brand">
          <RouterLink to="/" class="logo" aria-label="Pazarama Logo">
            <img :src="logoUrl" alt="pazarama" width="190" height="29" />
          </RouterLink>
          <RouterLink class="header__plus-discover" to="/pazarama-plus">
            <span class="header__plus-text">Plus'ı Keşfet</span>
            <span class="header__yeni">YENİ</span>
          </RouterLink>
        </div>

        <div class="header__util-links">
          <RouterLink
            v-for="link in utilityLinks"
            :key="link.to + link.name"
            class="header__util-link"
            :class="{ 'header__util-link--accent': link.accent }"
            :to="link.to"
          >
            <svg
              v-if="link.icon === 'opportunity'"
              class="header__util-ico"
              viewBox="0 0 15 16"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <path
                fill="#8A8A94"
                d="M8.877 1.006a2.118 2.118 0 00-2.748 0l-.951.811a.706.706 0 01-.402.167l-1.246.099a2.118 2.118 0 00-1.944 1.943l-.098 1.247a.706.706 0 01-.168.402l-.81.951a2.118 2.118 0 000 2.748l.81.952a.706.706 0 01.167.402l.1 1.246a2.118 2.118 0 001.943 1.943l1.246.1c.148.011.29.07.402.167l.951.81a2.118 2.118 0 002.748 0l.952-.81a.706.706 0 01.403-.167l1.246-.1a2.118 2.118 0 001.943-1.943l.099-1.246a.705.705 0 01.167-.402l.81-.952a2.118 2.118 0 000-2.748l-.81-.951a.706.706 0 01-.167-.403l-.099-1.246a2.118 2.118 0 00-1.943-1.943l-1.247-.1a.706.706 0 01-.402-.166l-.952-.811zM9.5 5.004l1 .999-4.993 4.993-1-.999L9.5 5.005zM6.255 6.753A1.06 1.06 0 114.731 5.28a1.06 1.06 0 011.524 1.472zm2.497 3.994a1.058 1.058 0 111.497-1.497 1.059 1.059 0 01-1.497 1.497"
              />
            </svg>
            <svg
              v-else-if="link.icon === 'sell'"
              class="header__util-ico"
              viewBox="0 0 15 15"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <path
                fill="#FFA908"
                d="M13.081 6l.932-1.887a.394.394 0 00-.328-.569l-2.098-.136-.133-2.098a.396.396 0 00-.57-.329l-1.879.932L7.83.165a.41.41 0 00-.657 0l-1.164 1.75L4.13.983a.395.395 0 00-.569.329l-.143 2.096-2.099.136a.395.395 0 00-.328.569l.931 1.885L.176 7.165a.395.395 0 000 .657l1.75 1.164-.936 1.889a.394.394 0 00.328.569l2.098.135.135 2.1a.394.394 0 00.57.328l1.885-.932 1.163 1.75a.395.395 0 00.657 0l1.164-1.75 1.885.932a.398.398 0 00.511-.146.395.395 0 00.06-.183l.134-2.098 2.098-.136a.395.395 0 00.329-.57l-.932-1.88 1.75-1.164a.395.395 0 000-.657l-1.75-1.164.006-.01z"
              />
              <path
                fill="#0137F3"
                d="M10.69 6.642l.532-1.078a.226.226 0 00-.187-.324l-1.2-.078-.075-1.2a.226.226 0 00-.325-.187l-1.074.533-.672-1a.234.234 0 00-.375 0l-.665 1-1.074-.532a.226.226 0 00-.326.188l-.082 1.198-1.199.077a.226.226 0 00-.188.325l.533 1.078-.998.666a.226.226 0 000 .376l1 .665-.535 1.08a.225.225 0 00.188.324l1.199.078.077 1.2a.226.226 0 00.325.187l1.078-.533.665 1a.226.226 0 00.375 0l.665-1 1.077.533a.228.228 0 00.292-.083.226.226 0 00.034-.105l.077-1.199 1.2-.078a.226.226 0 00.187-.325l-.533-1.074 1-.665a.226.226 0 000-.376l-1-.665.004-.006z"
              />
            </svg>
            <svg
              v-else-if="link.icon === 'destek'"
              class="header__util-ico"
              viewBox="0 0 20 19"
              width="17"
              height="17"
              aria-hidden="true"
            >
              <path
                fill="#063FE9"
                d="M20 9.864c-.005.75-.137 1.144-.489 1.666-.526.713-1.637 2.063-4.002 4.95-.727.885-.234 1.673-.615 1.673h-4.258c-.27 0-.155-.29.077-2.171.325-2.307 1.154-3.597 1.934-4.354a6.218 6.218 0 011.005-.648c1.295-.704 2.585-3.16 3.614-2.868a.648.648 0 01.429.41c.14.414.017.406-2.875 4.14-.26.338.251.735.512.395l2.767-3.58c.47-.637.285-1.37-.227-1.77l.16-.892c-.835-2.643.467-3.748 1.087-3.267.158.124.148.026.63 1.922.157.617.236 1.254.239 1.89l.007 2.497.005.007zM0 9.864c.005.75.136 1.144.488 1.666.527.713 1.637 2.063 4.002 4.95.728.885.235 1.673.615 1.673h4.258c.27 0 .156-.29-.076-2.171-.326-2.307-1.154-3.597-1.934-4.354a6.215 6.215 0 00-1.005-.648c-1.295-.704-2.585-3.16-3.615-2.868a.648.648 0 00-.428.41c-.141.414-.017.406 2.875 4.14.26.338-.252.735-.513.395L1.9 9.477c-.469-.637-.284-1.37.228-1.77l-.16-.892C2.802 4.172 1.5 3.067.88 3.548c-.158.124-.149.026-.63 1.922a7.49 7.49 0 00-.244 1.895L0 9.862v.002z"
              />
              <path
                fill="#FF008B"
                d="M10 2.2C10.946.956 12.47.446 13.832 1.06c1.728.778 2.652 3.114 1.798 5.11-.718 1.675-3.258 3.176-5.63 5.505-2.37-2.33-4.909-3.83-5.627-5.505-.857-1.996.067-4.332 1.795-5.11C7.528.446 9.055.956 10 2.2z"
              />
            </svg>
            <svg
              v-else-if="link.icon === 'heart'"
              class="header__util-ico"
              viewBox="0 0 24 22"
              width="18"
              height="16.5"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M17 .8c-1.9 0-3.7.9-5 2.3C10.8 1.6 9 .8 7 .8 3.7.7 1 3.4 1 6.7v.2c0 4.2 3.7 7.6 9.4 12.8l1.6 1.4 1.6-1.4C19.3 14.4 23 11 23 6.8c.1-3.3-2.6-6-5.9-6.1 0 .1-.1.1-.1.1z"
              />
            </svg>
            {{ link.name }}
          </RouterLink>
          <RouterLink class="header__plus-pill" to="/pazarama-plus">Pazarama Plus</RouterLink>
        </div>
      </div>
    </div>

    <div class="header__main">
      <div class="container header__main-inner">
        <SearchBar />
        <nav class="header__actions">
          <RouterLink class="header__maximum" to="/sayfa/maximum-pazaramapuan" aria-label="Puanlarını Aktar">
            <span class="header__maximum-logo">
              <img :src="maximumLogoUrl" alt="maximum" width="100" height="34" />
            </span>
            <span class="header__maximum-cta">
              Puanlarını Aktar
              <svg class="header__maximum-chevron" viewBox="0 0 21 22" width="9" height="9" aria-hidden="true">
                <path
                  d="M13.475 9.144L9.459 5.131A.875.875 0 008.225 6.37l4.013 4.013a.875.875 0 010 1.237l-4.013 4.013a.875.875 0 101.238 1.237l4.012-4.013a2.625 2.625 0 000-3.712z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </RouterLink>
          <RouterLink class="header__action header__action--kupon" to="/hesabim" aria-label="Kuponlarım">
            <span class="header__kupon-ring" aria-hidden="true" />
            <span class="header__kupon-inner">
              <svg class="header__action-svg" viewBox="0 0 21 16" width="18" height="18" aria-hidden="true">
                <path d="M19.5 1.75h-18v3l.5.5 2 3-2 3v3h17l.5-2v-1.5L17 9.25l-.5-2 2.5-2 .5-3.5z" fill="#FF008B" fill-opacity=".1" />
                <path
                  d="M20.5 13V9.667h-.833a1.666 1.666 0 110-3.334h.833V3A2.5 2.5 0 0018 .5H.5v5.833h.833a1.667 1.667 0 010 3.334H.5V15.5H18a2.5 2.5 0 002.5-2.5zM2.167 11.228a3.333 3.333 0 000-6.456V2.167h4.166v2.5H8v-2.5h10a.833.833 0 01.833.833v1.772a3.333 3.333 0 000 6.456V13a.834.834 0 01-.833.833H8v-2.5H6.333v2.5H2.167v-2.605z"
                  fill="#FF008B"
                />
                <path d="M8 9.667V6.334H6.333v3.333H8z" fill="#FF008B" />
              </svg>
              Kuponlarım
            </span>
          </RouterLink>
          <RouterLink
            v-if="auth.isLoggedIn"
            class="header__action header__action--login"
            to="/hesabim"
            aria-label="Hesabım"
          >
            Hesabım
          </RouterLink>
          <RouterLink
            v-else
            class="header__action header__action--login"
            to="/giris"
            aria-label="Hesap menüsünü aç, giriş yapın veya üye olun"
          >
            <svg class="header__action-svg" viewBox="0 0 14 18" width="18" height="18" aria-hidden="true">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                fill="currentColor"
                d="M9.389 8.132a4.59 4.59 0 01-2.477.721A4.558 4.558 0 013.762 7.6a4.198 4.198 0 01-1.307-3.025c0-.846.262-1.673.751-2.377a4.423 4.423 0 012-1.576A4.63 4.63 0 017.783.378a4.518 4.518 0 012.282 1.17 4.23 4.23 0 011.22 2.192 4.12 4.12 0 01-.254 2.472 4.321 4.321 0 01-1.641 1.92zm-.826-5.93a3.06 3.06 0 00-1.65-.48c-.789 0-1.545.3-2.102.835a2.796 2.796 0 00-.87 2.017c0 .564.174 1.116.5 1.585.327.47.791.835 1.334 1.05.543.217 1.14.273 1.717.163a3.012 3.012 0 001.521-.78 2.82 2.82 0 00.814-1.461 2.747 2.747 0 00-.17-1.648 2.881 2.881 0 00-1.094-1.28zm-6.376 9.96a6.837 6.837 0 014.725-1.883 6.837 6.837 0 014.726 1.882 6.298 6.298 0 011.96 4.537.7.7 0 01-.218.504.759.759 0 01-.525.209.759.759 0 01-.525-.209.699.699 0 01-.218-.504 4.893 4.893 0 00-1.523-3.53 5.312 5.312 0 00-3.677-1.462c-1.379 0-2.701.526-3.677 1.462a4.893 4.893 0 00-1.523 3.53.7.7 0 01-.217.504.759.759 0 01-.526.209.759.759 0 01-.525-.209.7.7 0 01-.217-.504 6.298 6.298 0 011.96-4.537z"
              />
            </svg>
            Giriş Yap / Üye Ol
          </RouterLink>
          <RouterLink class="header__action header__action--cart" to="/sepetim" aria-label="Sepetim">
            <svg class="header__action-svg" viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
              <path
                fill="currentColor"
                d="M17.372 3.029a2.223 2.223 0 00-1.711-.8H3.649l-.03-.261A2.229 2.229 0 001.405 0H1.24a.743.743 0 100 1.486h.165a.743.743 0 01.738.656l1.022 8.692a3.714 3.714 0 003.69 3.281h7.757a.743.743 0 100-1.486H6.855a2.229 2.229 0 01-2.095-1.486h8.856a3.715 3.715 0 003.655-3.055l.584-3.235a2.225 2.225 0 00-.483-1.824zm-.976 1.56l-.584 3.235a2.229 2.229 0 01-2.196 1.834H4.524l-.7-5.944h11.837a.743.743 0 01.735.876zM5.699 17.829a1.486 1.486 0 100-2.972 1.486 1.486 0 000 2.972zM13.126 17.829a1.486 1.486 0 100-2.972 1.486 1.486 0 000 2.972z"
              />
            </svg>
            Sepetim
            <span v-if="cart.count" class="header__cart-count">{{ cart.count }}</span>
          </RouterLink>
        </nav>
      </div>
    </div>
    </div>
    <div
      v-if="isFixed"
      class="header__chrome-spacer"
      :style="{ height: `${chromeHeight}px` }"
      aria-hidden="true"
    />

    <div
      v-if="catsOpen"
      class="header__mega-backdrop"
      aria-hidden="true"
      @mouseenter="closeMega"
      @click="closeMega"
    />

    <div class="header__cats" :class="{ 'header__cats--open': catsOpen }">
      <div class="container header__cats-anchor">
        <div class="header__cats-inner">
          <button
            class="header__cats-toggle"
            type="button"
            :aria-expanded="catsOpen"
            @click="openMega(megaSlug)"
            @mouseenter="openMega(megaSlug)"
          >
            <span class="header__burger" aria-hidden="true" />
            Kategoriler
          </button>
          <div class="header__cats-list">
            <RouterLink
              v-for="cat in topCategories"
              :key="cat.liveCode"
              class="header__cat"
              :class="{ 'header__cat--on': catsOpen && megaSlug === cat.slug }"
              :to="cat.to"
              @mouseenter="openMega(cat.slug)"
            >
              {{ cat.name }}
            </RouterLink>
          </div>
        </div>

        <div v-if="catsOpen" class="header__mega">
          <div class="header__mega-panel">
            <ul class="header__mega-left" role="list">
              <li
                v-for="cat in topCategories"
                :key="cat.liveCode"
                class="header__mega-left-item"
                :class="{ 'header__mega-left-item--on': megaSlug === cat.slug }"
                @mouseenter="openMega(cat.slug)"
              >
                <img
                  v-if="cat.icon"
                  class="header__mega-left-icon"
                  :src="cat.icon"
                  :alt="cat.name"
                  width="20"
                  height="20"
                  loading="lazy"
                />
                <RouterLink class="header__mega-left-link" :to="cat.to" @click="closeMega">
                  <span>{{ cat.name }}</span>
                  <svg class="header__mega-chevron" viewBox="0 0 6 10" width="6" height="12" aria-hidden="true">
                    <path
                      d="M1 1l4 4-4 4"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </RouterLink>
              </li>
            </ul>

            <div class="header__mega-right">
              <div class="header__mega-cols">
                <div v-for="(col, ci) in megaColumns" :key="`${megaSlug}-${ci}`" class="header__mega-col">
                  <div v-for="group in col" :key="group.to + group.title" class="header__mega-group">
                    <h3 class="header__mega-group-title">
                      <RouterLink :to="group.to" @click="closeMega">{{ group.title }}</RouterLink>
                    </h3>
                    <ul class="header__mega-group-list">
                      <li v-for="link in group.links" :key="link.to">
                        <RouterLink class="header__mega-link" :to="link.to" @click="closeMega">
                          {{ link.name }}
                        </RouterLink>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <aside class="header__mega-rail">
              <div class="header__mega-brands" aria-label="Popüler Mağazalar">
                <div class="header__mega-brands-row">
                  <RouterLink
                    v-for="brand in megaPopularBrands"
                    :key="brand.to"
                    class="header__mega-brand"
                    :to="brand.to"
                    :title="brand.name"
                    @click="closeMega"
                  >
                    <img :src="brand.img" :alt="brand.name" width="87" height="52" loading="lazy" />
                  </RouterLink>
                </div>
              </div>
              <RouterLink class="header__mega-promo" :to="megaPromoBanner.to" @click="closeMega">
                <img :src="megaPromoBanner.img" :alt="megaPromoBanner.name" width="280" height="40" loading="lazy" />
              </RouterLink>
            </aside>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: relative;
  z-index: 50;
  background: #fff;
}
.header__mega-backdrop {
  position: fixed;
  inset: 0;
  z-index: 40;
  background: rgba(29, 30, 50, 0.75);
  cursor: pointer;
}
.header__chrome {
  position: relative;
  z-index: 45;
  background: #fff;
}
.header__chrome--fixed {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  background: #fff;
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -2px rgba(0, 0, 0, 0.1);
  animation: header-fixed 0.3s ease-out forwards;
}
.header__chrome-spacer {
  width: 100%;
  pointer-events: none;
}
@keyframes header-fixed {
  from {
    transform: translateY(-100%);
  }
  to {
    transform: translateY(0);
  }
}
.header__ad-wrap {
  position: relative;
  z-index: 45;
  background: #050649;
  border-bottom: 4px solid #0137f3;
  display: flex;
  justify-content: center;
  box-sizing: content-box;
  height: 72px;
}
.header__ad {
  display: block;
  width: min(100%, var(--pz-container));
  height: 72px;
}
.header__ad img {
  width: 100%;
  height: 72px;
  object-fit: cover;
  object-position: center;
}
.header__top-inner {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 0;
  padding-block: 0 8px;
  min-height: 60px;
}
.header__brand {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0;
  white-space: nowrap;
  margin-top: 20px;
}
.logo img {
  display: block;
  width: 190px;
  height: 29px;
}
.header__plus-discover {
  display: inline-flex;
  align-items: center;
  margin-left: 0;
  color: #0137f3;
  font-weight: 600;
  min-height: 24px;
}
.header__plus-text {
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
  gap: 11px;
  margin-left: 176px;
  overflow-x: auto;
  scrollbar-width: none;
}
.header__util-links::-webkit-scrollbar {
  display: none;
}
.header__util-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  color: #8a8a94;
  font-size: 11px;
  font-weight: 600;
  line-height: 24px;
  height: 24px;
}
.header__util-link--accent {
  color: #0137f3;
}
.header__util-ico {
  flex: 0 0 auto;
  display: block;
}
.header__plus-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 26px;
  padding: 0 8px;
  border-radius: 6px;
  background: linear-gradient(to right, #00158c, #471599, #c40da3);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  line-height: 24px;
}
.header__main {
  border-bottom: 0;
}
.header__main-inner {
  display: flex;
  align-items: center;
  gap: 0;
  padding-block: 0 24px;
  min-height: 52px;
}
.header__actions {
  display: flex;
  gap: 0;
  align-items: center;
  font-weight: 600;
  font-size: 12px;
  white-space: nowrap;
  flex: 0 0 auto;
  margin-left: 0;
  height: 52px;
}
.header__maximum {
  width: 100px;
  height: 52px;
  margin-left: 16px;
  border: 0.8px solid #e3e3e5;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  flex: 0 0 auto;
  background: #fff;
  transition:
    transform 0.22s ease,
    box-shadow 0.22s ease,
    border-color 0.22s ease;
}
.header__maximum:hover {
  transform: translateY(-2px) scale(1.02);
  border-color: #cfd0d8;
  box-shadow: 0 6px 16px rgba(29, 30, 50, 0.12);
}
.header__maximum-logo {
  flex: 0 0 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #fff;
}
.header__maximum-logo img {
  width: 100px;
  height: 34px;
  object-fit: contain;
  transform: scale(1.15);
  display: block;
}
.header__maximum-cta {
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  background: #f1f1f2;
  color: #555665;
  font-size: 9px;
  font-weight: 600;
  line-height: 1;
  padding: 0 4px 0 8px;
}
.header__maximum-chevron {
  flex: 0 0 auto;
  color: #555665;
  transition: transform 0.22s ease;
}
.header__maximum:hover .header__maximum-chevron {
  transform: translateX(2px);
}
.header__action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #1d1e32;
  height: 50px;
  margin-left: 12px;
}
.header__action--kupon {
  position: relative;
  margin-left: 16px;
  height: 50px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  min-width: 110px;
  justify-content: center;
  color: #1d1e32;
  isolation: isolate;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}
.header__kupon-ring {
  position: absolute;
  inset: 0;
  border-radius: 8px;
  padding: 1.5px;
  background: conic-gradient(from var(--kupon-angle, 0deg), #f219af, #ff8fd0, #0137f3, #f219af);
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: exclude;
  animation: kupon-spin 2.8s linear infinite;
  pointer-events: none;
}
.header__kupon-inner {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 100%;
  width: 100%;
  padding: 0 10px;
  border-radius: 7px;
  background: #fff;
}
.header__action--kupon:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 6px 16px rgba(242, 25, 175, 0.18);
}
.header__action--kupon:hover .header__kupon-ring {
  animation-duration: 1.2s;
}
@property --kupon-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}
@keyframes kupon-spin {
  to {
    --kupon-angle: 360deg;
  }
}
.header__action--login {
  height: 50px;
  padding: 0 12px;
  border-radius: 6px;
  background: #f2f4f6;
  color: #555665;
  font-size: 12px;
}
.header__action--cart {
  position: relative;
  height: 48px;
  padding: 0 12px;
  border-radius: 6px;
  background: #f2f4f6;
  color: #555665;
  font-size: 12px;
}
.header__action-svg {
  flex: 0 0 auto;
  display: block;
  color: #555665;
}
.header__cart-count {
  position: absolute;
  top: 2px;
  right: 2px;
  background: var(--pz-magenta);
  color: #fff;
  border-radius: 999px;
  font-size: 10px;
  min-width: 16px;
  height: 16px;
  display: grid;
  place-items: center;
  padding: 0 3px;
}
.header__cats {
  position: relative;
  z-index: 45;
  border-bottom: 0.8px solid #d6d6dc;
  background: #fff;
}
.header__cats-anchor {
  position: relative;
}
.header__cats-inner {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-block: 0;
  gap: 0;
}
.header__cats-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 0;
  background: transparent;
  font-weight: 600;
  font-size: 12px;
  line-height: 24px;
  cursor: pointer;
  padding: 10px 10px 15px 0;
  color: var(--pz-text);
  flex: 0 0 auto;
  white-space: nowrap;
}
.header__burger {
  width: 16px;
  height: 12px;
  border-top: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  position: relative;
}
.header__burger::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 3px;
  border-top: 2px solid currentColor;
}
.header__cats-list {
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 0;
}
.header__cat {
  flex: 0 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  white-space: normal;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  color: #1d1e32;
  padding: 10px 10px 15px;
  border-left: 0.8px solid #e4e4e8;
  max-width: none;
}
.header__cat:hover,
.header__cat--on {
  color: #0137f3;
}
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
  background: #fff;
  min-height: 624px;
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
  padding: 12px 20px 12px 10px;
  color: #555665;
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
  gap: 4px;
  min-width: 0;
  color: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: 0;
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
  max-width: 704px;
}
.header__mega-cols {
  display: flex;
  padding-left: 4px;
  align-items: flex-start;
}
.header__mega-col {
  flex: 1;
  min-width: 0;
  max-width: 175px;
}
.header__mega-group-title {
  margin: 0;
  padding: 12px 10px 4px 8px;
  font-size: 12px;
  font-weight: 700;
  line-height: 20px;
  color: #555665;
}
.header__mega-group-title a {
  color: #0137f3;
  font-size: 12px;
  font-weight: 600;
}
.header__mega-group-title a:hover {
  text-decoration: underline;
}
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
  font-size: 11px;
  font-weight: 600;
  color: #000;
  padding-left: 4px;
  line-height: 1.35;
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
.header__mega-brands-row {
  display: flex;
  gap: 14px;
  justify-content: flex-start;
}
.header__mega-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 87px;
  height: 52px;
  border: 1px solid #e3e3e5;
  border-radius: 6px;
  overflow: hidden;
  background: #fff;
}
.header__mega-brand img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}
.header__mega-promo {
  display: block;
  margin-top: 16px;
}
.header__mega-promo img {
  width: 100%;
  height: auto;
  display: block;
}
@media (max-width: 1000px) {
  .header__top-inner,
  .header__main-inner {
    flex-wrap: wrap;
  }
  .header__cats-list {
    display: none;
  }
  .header__cats--open .header__cats-list {
    display: flex;
    flex-direction: column;
    position: absolute;
    left: 0;
    right: 0;
    background: #fff;
    padding: 12px 16px 16px;
    border-bottom: 1px solid var(--pz-border);
    z-index: 30;
  }
}
</style>
