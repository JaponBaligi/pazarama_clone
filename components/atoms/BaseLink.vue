<script setup lang="ts">
defineProps<{ to: string }>()
</script>

<template>
  <NuxtLink class="link" :to="to"><slot /></NuxtLink>
</template>

<style scoped>
.link { color: var(--pz-blue); }
</style>
