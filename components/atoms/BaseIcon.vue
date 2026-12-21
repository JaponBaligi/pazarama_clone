<script setup lang="ts">
defineProps<{ name: 'search' | 'cart' | 'user' | 'heart' | 'menu' | 'close' }>()
</script>

<template>
  <span class="icon" aria-hidden="true">
    <svg v-if="name === 'search'" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
    <svg v-else-if="name === 'cart'" viewBox="0 0 24 24"><path d="M4 5h2l2 11h10l2-8H7" /><circle cx="10" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /></svg>
    <svg v-else-if="name === 'user'" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.2" /><path d="M5 19c1.5-3 4-4.5 7-4.5S17.5 16 19 19" /></svg>
    <svg v-else-if="name === 'heart'" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z" /></svg>
    <svg v-else-if="name === 'menu'" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
    <svg v-else viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
  </span>
</template>

<style scoped>
.icon { display: inline-flex; width: 20px; height: 20px; }
svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; }
</style>
