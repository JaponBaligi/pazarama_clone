<script setup lang="ts">
const ui = useUiStore()
const router = useRouter()

function close() {
  ui.guestCouponsOpen = false
}

function goLogin() {
  ui.guestCouponsOpen = false
  router.push({ path: '/giris', query: { redirect: '/hesabim/kuponlarim' } })
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

function onBackdrop(event: MouseEvent) {
  if (event.target === event.currentTarget) close()
}

watch(() => ui.guestCouponsOpen, (open) => {
  if (!import.meta.client) return
  if (open) window.addEventListener('keydown', onKey)
  else window.removeEventListener('keydown', onKey)
})

onUnmounted(() => {
  if (import.meta.client) window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div
    v-if="ui.guestCouponsOpen"
    class="guest-coupon"
    role="dialog"
    tabindex="-1"
    aria-labelledby="guest-coupon-title"
    @click="onBackdrop"
  >
    <div class="guest-coupon__card">
      <div class="guest-coupon__body">
        <span id="guest-coupon-title" class="guest-coupon__title">Pazarama Kupon</span>
        <span class="guest-coupon__text">Kuponlarınızı görüntüleyebilmek için Giriş Yapın.</span>
        <button class="guest-coupon__login" type="button" @click="goLogin">Giriş Yap / Üye Ol</button>
        <button class="guest-coupon__cancel" type="button" @click="close">Vazgeç</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.guest-coupon {
  position: fixed;
  inset: 0;
  z-index: 70;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.3);
}
.guest-coupon__card {
  width: 320px;
  padding: 24px 16px 16px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
}
.guest-coupon__body {
  display: flex;
  flex-direction: column;
  padding: 8px 0;
  text-align: center;
}
.guest-coupon__title {
  margin: 0 0 32px;
  color: #000;
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
}
.guest-coupon__text {
  margin: 0 12px 32px;
  color: #555665;
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
}
.guest-coupon__login,
.guest-coupon__cancel {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 50px;
  padding: 0 12px;
  border: 0;
  border-radius: 6px;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  cursor: pointer;
}
.guest-coupon__login {
  margin-bottom: 12px;
  background: #ff008b;
}
.guest-coupon__cancel {
  background: #c6c6cb;
}
</style>
