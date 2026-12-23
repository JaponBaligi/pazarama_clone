<script setup lang="ts">
import type { CartItem } from '~/types/commerce'
defineProps<{ item: CartItem }>()
defineEmits<{ qty: [value: number]; remove: [] }>()
</script>

<template>
  <article class="row">
    <img :src="item.imageUrl" :alt="item.name" width="96" height="96">
    <div class="row__info">
      <strong>{{ item.name }}</strong>
      <p class="muted">{{ item.color }} / {{ item.size }}</p>
      <ProductPrice :kurus="item.priceKurus" />
      <div class="row__qty">
        <QuantitySelector :model-value="item.quantity" :max="item.stock" @update:model-value="$emit('qty', $event)" />
        <button class="row__remove" type="button" @click="$emit('remove')">Kaldır</button>
      </div>
    </div>
    <strong class="row__line">{{ formatTry(item.priceKurus * item.quantity) }}</strong>
  </article>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: 96px 1fr auto;
  gap: 12px;
  align-items: start;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 12px;
}
.row img {
  width: 96px;
  height: 96px;
  object-fit: contain;
  border: 1px solid var(--pz-border);
  border-radius: 4px;
  background: #fafafa;
}
.row__info { min-width: 0; display: grid; gap: 4px; }
.row__info p { margin: 0; }
.row__qty { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 6px; }
.row__remove {
  border: 0;
  background: transparent;
  color: var(--pz-danger);
  cursor: pointer;
  text-decoration: underline;
}
.row__line { white-space: nowrap; }
@media (max-width: 700px) {
  .row { grid-template-columns: 72px 1fr; }
  .row img { width: 72px; height: 72px; }
  .row__line { grid-column: 2; }
}
</style>
