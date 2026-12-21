<script setup lang="ts">
import type { CartItem } from '~/types/commerce'
defineProps<{ item: CartItem }>()
defineEmits<{ qty: [value: number]; remove: [] }>()
</script>

<template>
  <article class="row">
    <img :src="item.imageUrl" :alt="item.name" width="72" height="72">
    <div>
      <strong>{{ item.name }}</strong>
      <p class="muted">{{ item.color }} / {{ item.size }}</p>
      <ProductPrice :kurus="item.priceKurus" />
    </div>
    <QuantitySelector :model-value="item.quantity" :max="item.stock" @update:model-value="$emit('qty', $event)" />
    <BaseButton variant="ghost" @click="$emit('remove')">Sil</BaseButton>
  </article>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: 72px 1fr auto auto;
  gap: 12px;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid var(--pz-border);
}
@media (max-width: 700px) {
  .row { grid-template-columns: 72px 1fr; }
}
</style>
