<script setup lang="ts">
definePageMeta({ ssr: false })
const cart = useCartStore()
onMounted(() => cart.hydrate())
usePageSeo('Sepetim | Pazarama', 'Sepetinizdeki ürünler')
</script>

<template>
  <div class="container cart-page">
    <h1>Sepetim <span v-if="cart.items.length">({{ cart.items.length }})</span></h1>
    <BaseSpinner v-if="!cart.loaded" />
    <EmptyState v-else-if="cart.loadError" title="Sepet yüklenemedi" :text="cart.loadError" />
    <div v-else-if="!cart.items.length" class="cart__empty">
      <p>Sepetiniz boş.</p>
      <NuxtLink to="/">Alışverişe devam et</NuxtLink>
    </div>
    <div v-else class="cart__layout">
      <div class="cart__list">
        <CartItemRow
          v-for="item in cart.items"
          :key="item.id"
          :item="item"
          @qty="cart.updateQty(item.id, $event)"
          @remove="cart.remove(item.id)"
        />
      </div>
      <CheckoutSummary show-checkout />
    </div>
  </div>
</template>

<style scoped>
.cart-page { padding: 24px 0 48px; }
.cart-page h1 { margin: 0 0 16px; font-size: 24px; color: #1d1e32; }
.cart-page h1 span { color: #8e8f99; font-weight: 600; font-size: 18px; }
.cart__empty {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 32px 24px;
  text-align: center;
  color: var(--pz-text-muted);
}
.cart__empty p { margin: 0 0 10px; }
.cart__layout {
  display: grid;
  gap: 20px;
  align-items: start;
}
.cart__list { display: grid; gap: 12px; }
@media (min-width: 900px) {
  .cart__layout { grid-template-columns: 1fr 300px; }
}
</style>
