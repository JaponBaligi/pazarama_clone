<script setup lang="ts">
const props = defineProps<{ minPrice: string; maxPrice: string }>()
const emit = defineEmits<{ apply: [payload: { minPrice: string; maxPrice: string }] }>()
const minValue = ref(props.minPrice)
const maxValue = ref(props.maxPrice)

watch(() => [props.minPrice, props.maxPrice], ([min, max]) => {
  minValue.value = min
  maxValue.value = max
})
</script>

<template>
  <section class="price">
    <h3>Fiyat</h3>
    <div class="price__row">
      <BaseInput v-model="minValue" placeholder="Min TL" />
      <BaseInput v-model="maxValue" placeholder="Max TL" />
    </div>
    <BaseButton variant="ghost" @click="emit('apply', { minPrice: minValue, maxPrice: maxValue })">Uygula</BaseButton>
  </section>
</template>

<style scoped>
.price { display: grid; gap: 8px; margin-bottom: 8px; }
.price h3 { margin: 0; font-size: 14px; font-weight: 700; color: #1d1e32; }
.price__row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
</style>
