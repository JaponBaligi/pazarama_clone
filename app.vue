<script setup lang="ts">
import GuestCouponModal from '~/components/organisms/GuestCouponModal.vue'

const auth = useAuthStore()
</script>

<template>
  <div>
    <ClientOnly>
      <p v-if="auth.demoMode" class="demo-banner">
        Firebase anahtarları yok. Giriş, sepet, favori, adres, sipariş ve yorum bu tarayıcıda yerel demo deposunda tutuluyor.
      </p>
    </ClientOnly>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <ClientOnly>
      <MobileMenu />
      <MiniCartDrawer />
      <LoginModal />
      <GuestPointsModal />
      <GuestCouponModal />
      <AddressModal />
      <QuickViewModal />
      <ToastHost />
      <BackToTop />
    </ClientOnly>
  </div>
</template>

<style scoped>
.demo-banner {
  margin: 0;
  padding: 8px 16px;
  background: #fff4d6;
  color: #6b4e00;
  font-size: 0.85rem;
}
</style>
