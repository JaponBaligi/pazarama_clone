<script setup lang="ts">
const auth = useAuthStore()
const route = useRoute()
const open = ref(false)
let closeTimer: ReturnType<typeof setTimeout> | null = null

const accountLinks = [
  { label: 'Siparişlerim', to: '/hesabim/siparislerim' },
  { label: 'Satıcı Sorularım & Taleplerim', to: '/hesabim/sorularim' },
  { label: 'Kuponlarım', to: '/hesabim/kuponlarim' },
  { label: 'Favorilerim', to: '/hesabim/favorilerim' },
  { label: 'Puanlarım', to: '/hesabim/puanlarim' },
  { label: 'Değerlendirmelerim', to: '/hesabim/degerlendirmelerim' },
  { label: 'Takip Ettiğim Mağazalar', to: '/hesabim/takip-ettiklerim/magazalar' },
  { label: 'Kayıtlı Kartlarım', to: '/hesabim/kartlarim' },
  { label: 'Adreslerim', to: '/hesabim/adreslerim' },
]

function showMenu() {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  open.value = true
}

function scheduleClose() {
  if (closeTimer) clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    open.value = false
    closeTimer = null
  }, 120)
}

function toggleMenu() {
  open.value = !open.value
}

function closeMenu() {
  open.value = false
}

watch(() => route.fullPath, closeMenu)

onUnmounted(() => {
  if (closeTimer) clearTimeout(closeTimer)
})
</script>

<template>
  <div class="account" @mouseenter="showMenu" @mouseleave="scheduleClose">
    <button
      class="account__btn"
      type="button"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-label="auth.isLoggedIn ? 'Hesap menüsünü aç' : 'Hesap menüsünü aç, giriş yapın veya üye olun'"
      @click="toggleMenu"
    >
      <svg class="account__icon" viewBox="0 0 14 18" width="18" height="18" aria-hidden="true">
        <path
          fill="currentColor"
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M9.389 8.132a4.59 4.59 0 01-2.477.721A4.558 4.558 0 013.762 7.6a4.198 4.198 0 01-1.307-3.025c0-.846.262-1.673.751-2.377a4.423 4.423 0 012-1.576A4.63 4.63 0 017.783.378a4.518 4.518 0 012.282 1.17 4.23 4.23 0 011.22 2.192 4.12 4.12 0 01-.254 2.472 4.321 4.321 0 01-1.641 1.92zm-.826-5.93a3.06 3.06 0 00-1.65-.48c-.789 0-1.545.3-2.102.835a2.796 2.796 0 00-.87 2.017c0 .564.174 1.116.5 1.585.327.47.791.835 1.334 1.05.543.217 1.14.273 1.717.163a3.012 3.012 0 001.521-.78 2.82 2.82 0 00.814-1.461 2.747 2.747 0 00-.17-1.648 2.881 2.881 0 00-1.094-1.28zm-6.376 9.96a6.837 6.837 0 014.725-1.883 6.837 6.837 0 014.726 1.882 6.298 6.298 0 011.96 4.537.7.7 0 01-.218.504.759.759 0 01-.525.209.759.759 0 01-.525-.209.699.699 0 01-.218-.504 4.893 4.893 0 00-1.523-3.53 5.312 5.312 0 00-3.677-1.462c-1.379 0-2.701.526-3.677 1.462a4.893 4.893 0 00-1.523 3.53.7.7 0 01-.217.504.759.759 0 01-.526.209.759.759 0 01-.525-.209.7.7 0 01-.217-.504 6.298 6.298 0 011.96-4.537z"
        />
      </svg>
      <span>{{ auth.isLoggedIn ? 'Hesabım' : 'Giriş Yap / Üye Ol' }}</span>
    </button>

    <div v-if="open" class="account__menu" role="menu" aria-label="Hesap menüsü">
      <span class="account__arrow" aria-hidden="true" />
      <div class="account__panel">
        <div class="account__intro">
          <NuxtLink class="account__plus" to="/pazarama-plus" role="menuitem" @click="closeMenu">
            <span class="account__plus-bg">
              <img src="/images/plus-logo-badge.svg" alt="Pazarama Plus Logo" width="43" height="31">
              <span class="account__plus-copy">
                <span>Plus Üyeleri</span>
                <span>Daha Çok Kazanıyor!</span>
              </span>
              <svg class="account__plus-arrow" viewBox="0 0 24 24" width="6" height="10" aria-hidden="true">
                <path fill="currentColor" d="M15.4 9.879l-4.589-4.586A1 1 0 009.4 6.707l4.586 4.586a1 1 0 010 1.414L9.4 17.293a1 1 0 101.415 1.414l4.585-4.586a3 3 0 000-4.242z" />
              </svg>
            </span>
          </NuxtLink>
          <NuxtLink
            class="account__cta"
            :to="auth.isLoggedIn ? '/hesabim' : '/giris'"
            role="menuitem"
            @click="closeMenu"
          >
            {{ auth.isLoggedIn ? 'Hesabım' : 'Giriş Yap / Üye Ol' }}
          </NuxtLink>
        </div>

        <ul class="account__list">
          <li v-for="item in accountLinks" :key="item.to">
            <NuxtLink :to="item.to" role="menuitem" @click="closeMenu">{{ item.label }}</NuxtLink>
          </li>
          <li class="account__assistant-row">
            <NuxtLink class="account__assistant" to="/hesabim/dijital-asistan" role="menuitem" aria-label="Pazarama Dijital Asistan" @click="closeMenu">
              <img src="/images/digital-assistant.svg" alt="" width="168" height="46">
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/hesabim/ayarlar" role="menuitem" @click="closeMenu">Ayarlarım</NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.account {
  position: relative;
  margin-left: 12px;
}
.account__btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 50px;
  padding: 0 12px;
  border: 0;
  border-radius: 6px;
  background: #f2f4f6;
  color: #8a8a94;
  font-size: 12px;
  font-weight: 600;
  line-height: 24px;
  cursor: pointer;
  white-space: nowrap;
}
.account__icon {
  display: block;
  width: 18px;
  height: 18px;
  flex: 0 0 auto;
}
.account__menu {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 90;
  width: 302px;
  padding-top: 20px;
}
.account__arrow {
  position: absolute;
  top: 12px;
  left: 65px;
  width: 16px;
  height: 16px;
  background: #fff;
  border-top: 0.8px solid #c6c6cb;
  border-left: 0.8px solid #c6c6cb;
  transform: rotate(45deg);
  z-index: 1;
}
.account__panel {
  position: relative;
  background: #fff;
  border: 0.8px solid #c6c6cb;
  border-radius: 16px;
  padding: 16px;
  min-width: 300px;
}
.account__intro {
  margin: 0 8px 12px;
}
.account__plus {
  display: block;
  color: #0137f3;
}
.account__plus-bg {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 58px;
  padding: 16px;
  border-radius: 8px;
  background: #1d1e32 url('/images/plus-account-bg.svg') center / cover no-repeat;
  color: #fff;
}
.account__plus-bg img {
  display: block;
  width: 43px;
  height: 31px;
  margin-right: 16px;
  flex: 0 0 auto;
}
.account__plus-copy {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
}
.account__plus-arrow {
  display: block;
  width: 6px;
  height: 10px;
  color: #fff;
  flex: 0 0 auto;
}
.account__cta {
  display: flex;
  align-items: center;
  width: 100%;
  height: 42px;
  margin-top: 8px;
  padding: 0 8px;
  border-radius: 6px;
  background: #e7ecff;
  color: #1d1e32;
  font-size: 13px;
  font-weight: 600;
  line-height: 24px;
}
.account__list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.account__list a {
  display: block;
  padding: 12px;
  color: #1d1e32;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}
.account__list li:not(.account__assistant-row) a {
  border-bottom: 0.8px solid #e3e3e5;
}
.account__list li:nth-last-child(3) a,
.account__list li:last-child a {
  border-bottom: 0;
}
.account__assistant-row a.account__assistant {
  display: block;
  padding: 8px 14px;
  border-bottom: 0;
  background: #dfe5fd;
  border: 0.8px solid #0137f3;
  border-radius: 8px;
}
.account__assistant img {
  display: block;
  width: 168px;
  height: 46px;
}
@media (max-width: 767px) {
  .account { display: none; }
}
</style>
