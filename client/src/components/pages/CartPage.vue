<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import BaseButton from '@/components/atoms/BaseButton.vue'
import { useCartStore } from '@/stores/cart'

const FREE_SHIP_THRESHOLD = 150000
const SHIPPING_FEE = 4990

const cart = useCartStore()
onMounted(() => cart.refresh())

function formatTry(kurus) {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
  }).format((Number(kurus) || 0) / 100)
}

const shippingKurus = computed(() =>
  cart.subtotalKurus >= FREE_SHIP_THRESHOLD ? 0 : SHIPPING_FEE
)
const shippingLabel = computed(() =>
  shippingKurus.value === 0 ? 'Ücretsiz' : formatTry(shippingKurus.value)
)
const totalLabel = computed(() => formatTry((cart.subtotalKurus || 0) + shippingKurus.value))
const freeShipHint = computed(() => {
  const left = FREE_SHIP_THRESHOLD - (cart.subtotalKurus || 0)
  if (left <= 0) return 'Kargo ücretsiz'
  return `${formatTry(left)} daha ekleyin, kargo bedava`
})
</script>

<template>
  <div class="container cart">
    <h1>Sepetim</h1>
    <div v-if="!cart.items.length" class="cart__empty">
      <p>Sepetin boş.</p>
      <RouterLink to="/">Alışverişe devam et</RouterLink>
    </div>
    <div v-else class="cart__layout">
      <ul class="cart__list">
        <li v-for="item in cart.items" :key="item.id" class="cart__item">
          <img :src="item.product.imageUrl" :alt="item.product.name" />
          <div class="cart__info">
            <RouterLink class="cart__name" :to="`/${item.product.slug}`">
              {{ item.product.name }}
            </RouterLink>
            <p class="cart__variant">{{ item.color }} / {{ item.size }}</p>
            <div class="cart__qty">
              <label>
                Adet
                <input
                  :value="item.quantity"
                  type="number"
                  min="1"
                  :max="item.stock"
                  @change="cart.updateQty(item.id, Number($event.target.value))"
                />
              </label>
              <button type="button" class="cart__remove" @click="cart.removeItem(item.id)">
                Kaldır
              </button>
            </div>
          </div>
          <strong class="cart__line">{{ item.lineTotalLabel }}</strong>
        </li>
      </ul>
      <aside class="cart__summary">
        <h2>Sipariş özeti</h2>
        <p><span>Ara toplam</span><span>{{ cart.subtotalLabel }}</span></p>
        <p><span>Kargo</span><span>{{ shippingLabel }}</span></p>
        <p class="cart__ship-hint">{{ freeShipHint }}</p>
        <p class="cart__total"><span>Toplam</span><span>{{ totalLabel }}</span></p>
        <RouterLink to="/odeme"><BaseButton>Alışverişi Tamamla</BaseButton></RouterLink>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.cart {
  padding: 24px 0 48px;
}
.cart__empty {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 32px 24px;
  text-align: center;
  color: var(--pz-text-muted);
}
.cart__empty p {
  margin: 0 0 10px;
}
.cart__layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 20px;
  align-items: start;
}
.cart__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
}
.cart__item {
  display: grid;
  grid-template-columns: 96px 1fr auto;
  gap: 12px;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 12px;
  align-items: start;
}
.cart__item img {
  width: 96px;
  height: 96px;
  object-fit: contain;
  border: 1px solid var(--pz-border);
  border-radius: 4px;
}
.cart__info {
  min-width: 0;
}
.cart__name {
  font-weight: 600;
  color: var(--pz-text);
}
.cart__variant {
  margin: 4px 0 10px;
  color: var(--pz-text-muted);
  font-size: 0.9rem;
}
.cart__qty {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.cart__qty label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  color: var(--pz-text-muted);
}
.cart__qty input {
  width: 64px;
  padding: 6px 8px;
  border: 1px solid var(--pz-border);
  border-radius: 6px;
  font: inherit;
}
.cart__remove {
  border: 0;
  background: transparent;
  color: var(--pz-danger);
  font: inherit;
  font-size: 0.9rem;
  cursor: pointer;
  text-decoration: underline;
}
.cart__line {
  white-space: nowrap;
}
.cart__summary {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 16px;
  display: grid;
  gap: 8px;
  position: sticky;
  top: 12px;
}
.cart__summary h2 {
  margin: 0 0 4px;
  font-size: 1.05rem;
}
.cart__summary > p {
  margin: 0;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.95rem;
}
.cart__ship-hint {
  color: var(--pz-success);
  font-size: 0.85rem !important;
  justify-content: flex-start !important;
}
.cart__total {
  font-weight: 800;
  font-size: 1.05rem !important;
  border-top: 1px solid var(--pz-border);
  padding-top: 8px;
  margin-top: 4px !important;
}
@media (max-width: 800px) {
  .cart__layout {
    grid-template-columns: 1fr;
  }
  .cart__item {
    grid-template-columns: 72px 1fr;
  }
  .cart__line {
    grid-column: 2;
  }
}
</style>
