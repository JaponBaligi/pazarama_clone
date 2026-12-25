<script setup lang="ts">
definePageMeta({ ssr: false, layout: 'cart' })
const cart = useCartStore()
onMounted(() => cart.hydrate())
usePageSeo('Alışveriş Sepetim - Pazarama', 'Sepetinizdeki ürünler')
</script>

<template>
  <div class="container cart-page">
    <div class="cart-page__title">
      <h1>Sepetim <span>( {{ cart.itemCount }} ürün)</span></h1>
    </div>
    <BaseSpinner v-if="!cart.loaded" />
    <EmptyState v-else-if="cart.loadError" title="Sepet yüklenemedi" :text="cart.loadError" />
    <div v-else-if="!cart.items.length" class="cart__empty">
      <EmptyCartMark size="lg" />
      <p>Sepetinizde ürün bulunmamaktadır.</p>
      <NuxtLink class="cart__start" to="/">Alışverişe Başlayın</NuxtLink>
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
.cart-page {
  display: flex;
  flex-direction: column;
  padding-top: 32px;
  padding-bottom: 0;
}
.cart-page__title {
  display: flex;
  align-items: center;
  min-height: 62px;
  margin: 12px 0;
  padding: 16px;
  background: #fff;
  border: 1px solid #e3e3e5;
  border-radius: 6px;
}
.cart-page h1 {
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 0;
  color: #1d1e32;
  font-size: 18px;
  font-weight: 600;
  line-height: 28px;
}
.cart-page h1 span {
  color: #8a8a94;
  font-size: 12px;
  font-weight: 400;
  line-height: 28px;
}
.cart__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 12px 0;
  padding: 48px 0;
  background: #fff;
  border: 1px solid #e3e3e5;
  border-radius: 6px;
  text-align: center;
}
.cart__empty :deep(.mark) { margin-bottom: 24px; }
.cart__empty p {
  margin: 0 0 24px;
  color: #555665;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}
.cart__start {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 200px;
  height: 40px;
  padding: 0 12px;
  border-radius: 6px;
  background: #ff008b;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
}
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
