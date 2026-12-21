<script setup lang="ts">
defineProps<{ name: string }>()
</script>

<template>
  <span class="avatar">{{ name.slice(0, 1).toUpperCase() }}</span>
</template>

<style scoped>
.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--pz-navy);
  color: #fff;
}
</style>
