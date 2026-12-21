<script setup lang="ts">
import { formatTry } from '~/utils/money'
defineProps<{ kurus: number; compareAt?: number | null }>()
</script>

<template>
  <span class="price">
    <strong>{{ formatTry(kurus) }}</strong>
    <s v-if="compareAt">{{ formatTry(compareAt) }}</s>
  </span>
</template>

<style scoped>
.price { display: inline-flex; gap: 8px; align-items: baseline; }
s { color: var(--pz-text-muted); font-size: 0.85rem; }
</style>
