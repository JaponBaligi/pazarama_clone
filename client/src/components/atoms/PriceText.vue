<script setup>
defineProps({
  priceLabel: String,
  compareAtLabel: { type: String, default: null },
  discountPercent: { type: Number, default: null },
})
</script>

<template>
  <div class="price">
    <span class="price__now">{{ priceLabel }}</span>
    <span v-if="compareAtLabel" class="price__was">{{ compareAtLabel }}</span>
    <span v-if="discountPercent" class="price__disc">%{{ discountPercent }}</span>
  </div>
</template>

<style scoped>
.price {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: baseline;
}
.price__now {
  color: var(--pz-price);
  font-weight: 700;
  font-size: 1.05rem;
}
.price__was {
  color: var(--pz-text-muted);
  text-decoration: line-through;
  font-size: 0.85rem;
}
.price__disc {
  color: var(--pz-magenta);
  font-size: 0.8rem;
  font-weight: 600;
}
</style>
