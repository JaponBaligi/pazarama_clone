<script setup lang="ts">
import { formatTry } from '~/utils/money'
const cart = useCartStore()
const shipping = computed(() => (cart.subtotalKurus >= 150000 ? 0 : 4990))
</script>

<template>
  <aside class="card summary">
    <h2>Sipariş özeti</h2>
    <p>Ara toplam: {{ formatTry(cart.subtotalKurus) }}</p>
    <p>Kargo: {{ shipping === 0 ? 'Ücretsiz' : formatTry(shipping) }}</p>
    <strong>Toplam: {{ formatTry(cart.subtotalKurus + shipping) }}</strong>
  </aside>
</template>

<style scoped>
.summary { padding: 16px; display: grid; gap: 8px; }
</style>
