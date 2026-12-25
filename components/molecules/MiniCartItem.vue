<script setup lang="ts">
import type { CartItem } from '~/types/commerce'

const props = defineProps<{ item: CartItem }>()

const linePrice = computed(() => {
  const amount = (props.item.priceKurus * props.item.quantity) / 100
  return `${new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)} TL`
})
</script>

<template>
  <article class="mini-item">
    <div class="mini-item__media">
      <img :src="item.imageUrl" alt="" width="40" height="60">
      <span v-if="item.quantity > 1" class="mini-item__qty">+{{ item.quantity }}</span>
    </div>
    <div class="mini-item__info">
      <h4>{{ item.name }}</h4>
      <p>{{ linePrice }}</p>
    </div>
  </article>
</template>

<style scoped>
.mini-item {
  display: flex;
  align-items: flex-start;
  padding: 20px 20px 8px;
  border-top: 1px solid #d6d6dc;
}
.mini-item:first-child { border-top: 0; }
.mini-item__media {
  position: relative;
  flex: 0 0 40px;
  width: 40px;
  height: 60px;
}
.mini-item__media img {
  display: block;
  width: 40px;
  height: 60px;
  object-fit: contain;
  border: 1px solid #e3e3e5;
  background: #fff;
}
.mini-item__qty {
  position: absolute;
  left: 50%;
  top: 75%;
  transform: translate(-50%, -50%);
  min-width: 22px;
  padding: 6px 5px;
  border: 2px solid #9ca3af;
  border-radius: 9999px;
  background: #fff;
  color: #555665;
  font-size: 12px;
  font-weight: 600;
  line-height: 12px;
  text-align: center;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
}
.mini-item__info {
  flex: 1;
  min-width: 0;
  margin-left: 16px;
}
.mini-item__info h4 {
  margin: 0 0 2px;
  color: #1d1e32;
  font-size: 13px;
  font-weight: 700;
  line-height: 19.5px;
}
.mini-item__info p {
  margin: 0;
  color: #000;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}
</style>
