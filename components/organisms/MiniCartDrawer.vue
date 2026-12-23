<script setup lang="ts">
import { formatTry } from '~/utils/money'
const ui = useUiStore()
const cart = useCartStore()
</script>

<template>
  <div v-if="ui.miniCartOpen" class="overlay" @click.self="ui.miniCartOpen = false">
    <aside class="drawer">
      <header>
        <strong>Sepetim</strong>
        <BaseButton variant="ghost" @click="ui.miniCartOpen = false"><BaseIcon name="close" /></BaseButton>
      </header>
      <EmptyState v-if="!cart.items.length" title="Sepet boş" text="Ürün ekleyerek başlayın." />
      <CartItemRow
        v-for="item in cart.items"
        :key="item.id"
        :item="item"
        @qty="cart.updateQty(item.id, $event)"
        @remove="cart.remove(item.id)"
      />
      <footer v-if="cart.items.length">
        <strong>{{ formatTry(cart.subtotalKurus) }}</strong>
        <NuxtLink to="/sepet" @click="ui.miniCartOpen = false">Sepete git</NuxtLink>
        <NuxtLink to="/odeme" @click="ui.miniCartOpen = false">Ödemeye geç</NuxtLink>
      </footer>
    </aside>
  </div>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; background: rgba(0,0,0,.35); z-index: 60; }
.drawer { position: absolute; right: 0; top: 0; height: 100%; width: min(100%, 380px); background: #fff; padding: 16px; overflow: auto; display: grid; align-content: start; gap: 12px; }
header, footer { display: flex; justify-content: space-between; gap: 8px; align-items: center; }
footer a { color: #0137f3; font-weight: 700; }
</style>
