<script setup lang="ts">
import { formatTry } from '~/utils/money'
withDefaults(defineProps<{ showCheckout?: boolean }>(), { showCheckout: false })
const cart = useCartStore()
const shipping = computed(() => (cart.subtotalKurus >= 150000 ? 0 : 4990))
const freeShipHint = computed(() => {
  const left = 150000 - (cart.subtotalKurus || 0)
  if (left <= 0) return 'Kargo ücretsiz'
  return `${formatTry(left)} daha ekleyin, kargo bedava`
})
</script>

<template>
  <aside class="summary">
    <h2>Sipariş özeti</h2>
    <p><span>Ara toplam</span><span>{{ formatTry(cart.subtotalKurus) }}</span></p>
    <p><span>Kargo</span><span>{{ shipping === 0 ? 'Ücretsiz' : formatTry(shipping) }}</span></p>
    <p class="summary__hint">{{ freeShipHint }}</p>
    <p class="summary__total"><span>Toplam</span><span>{{ formatTry(cart.subtotalKurus + shipping) }}</span></p>
    <NuxtLink v-if="showCheckout" class="summary__cta" to="/odeme">Sepeti Onayla</NuxtLink>
  </aside>
</template>

<style scoped>
.summary {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 16px;
  display: grid;
  gap: 8px;
  position: sticky;
  top: 12px;
}
.summary h2 { margin: 0 0 4px; font-size: 1.05rem; }
.summary > p {
  margin: 0;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.95rem;
}
.summary__hint {
  color: var(--pz-success);
  font-size: 0.85rem !important;
  justify-content: flex-start !important;
}
.summary__total {
  font-weight: 800;
  font-size: 1.05rem !important;
  border-top: 1px solid var(--pz-border);
  padding-top: 8px;
  margin-top: 4px !important;
}
.summary__cta {
  display: grid;
  place-items: center;
  min-height: 48px;
  border-radius: var(--pz-radius);
  background: #ff008b;
  color: #fff;
  font-weight: 700;
}
</style>
