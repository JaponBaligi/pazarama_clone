<script setup lang="ts">
defineProps<{ kurus: number; compareAt?: number | null }>()
</script>

<template>
  <div class="product-price">
    <BasePrice :kurus="kurus" :compare-at="compareAt" />
  </div>
</template>
