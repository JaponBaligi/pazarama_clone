<script setup lang="ts">
const ui = useUiStore()
const cart = useCartStore()
const route = useRoute()

const previewItems = computed(() => [...cart.items].reverse())

watch(() => route.fullPath, () => {
  ui.miniCartOpen = false
})
</script>

<template>
  <div
    v-if="ui.miniCartOpen"
    class="mini-cart"
    :class="{ 'mini-cart--empty': !cart.items.length }"
    role="dialog"
    aria-label="Sepet özeti"
  >
    <span class="mini-cart__arrow" aria-hidden="true" />
    <div class="mini-cart__panel">
      <template v-if="cart.items.length">
        <p class="mini-cart__count">{{ cart.itemCount }} ürün</p>
        <div class="mini-cart__list">
          <MiniCartItem v-for="item in previewItems" :key="item.id" :item="item" />
        </div>
        <div class="mini-cart__foot">
          <NuxtLink class="mini-cart__go" to="/sepet" @click="ui.miniCartOpen = false">Sepete Git</NuxtLink>
        </div>
      </template>
      <template v-else>
        <div class="mini-cart__empty">
          <EmptyCartMark size="sm" />
          <p>Sepetinizde ürün<br>bulunmamaktadır.</p>
        </div>
        <div class="mini-cart__empty-foot">
          <NuxtLink class="mini-cart__start" to="/" @click="ui.miniCartOpen = false">Alışverişe Başla</NuxtLink>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.mini-cart {
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 80;
  width: min(322px, calc(100vw - 16px));
  padding-top: 20px;
}
.mini-cart--empty { width: min(262px, calc(100vw - 16px)); }
.mini-cart__arrow {
  position: absolute;
  top: 12px;
  right: 36px;
  width: 16px;
  height: 16px;
  background: #fff;
  border-top: 1px solid #c6c6cb;
  border-left: 1px solid #c6c6cb;
  transform: rotate(45deg);
  z-index: 1;
}
.mini-cart__panel {
  position: relative;
  overflow: hidden;
  background: #fff;
  border: 1px solid #c6c6cb;
  border-radius: 6px;
}
.mini-cart__count {
  margin: 0;
  padding: 12px 20px;
  color: #1d1e32;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  text-align: right;
}
.mini-cart__list {
  max-height: 240px;
  overflow-y: auto;
  border-top: 1px solid #d6d6dc;
}
.mini-cart__foot {
  display: flex;
  padding: 8px 20px;
  border-top: 1px solid #d6d6dc;
}
.mini-cart__go {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 50px;
  border: 1px solid #fff;
  border-radius: 6px;
  color: #ff008b;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}
.mini-cart__go:hover { border-color: #ff008b; }
.mini-cart__empty {
  padding: 48px 20px;
  text-align: center;
}
.mini-cart__empty p {
  margin: 20px 0 0;
  color: #555665;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}
.mini-cart__empty-foot {
  padding: 20px;
  border-top: 1px solid #d6d6dc;
}
.mini-cart__start {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 50px;
  border-radius: 6px;
  background: #ff008b;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
}
</style>
