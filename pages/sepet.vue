<script setup lang="ts">
definePageMeta({ ssr: false })
const cart = useCartStore()
onMounted(() => cart.hydrate())
usePageSeo('Sepet | Pazar Clone', 'Sepetinizdeki ürünler')
</script>

<template>
  <div class="container">
    <h1 class="page-title">Sepetim</h1>
    <BaseSpinner v-if="!cart.loaded" />
    <EmptyState v-else-if="!cart.items.length" title="Sepet boş" text="Alışverişe devam ederek ürün ekleyin.">
      <NuxtLink to="/">Ana sayfa</NuxtLink>
    </EmptyState>
    <div v-else class="cart">
      <div class="card cart__list">
        <CartItemRow
          v-for="item in cart.items"
          :key="item.id"
          :item="item"
          @qty="cart.updateQty(item.id, $event)"
          @remove="cart.remove(item.id)"
        />
      </div>
      <CheckoutSummary />
      <NuxtLink to="/odeme"><BaseButton>Ödemeye geç</BaseButton></NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.cart { display: grid; gap: 16px; }
.cart__list { padding: 8px 16px; }
@media (min-width: 900px) {
  .cart { grid-template-columns: 1fr 280px; align-items: start; }
}
</style>
