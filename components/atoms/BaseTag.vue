<script setup lang="ts">
defineProps<{ text: string; active?: boolean }>()
</script>

<template>
  <span class="tag" :class="{ 'tag--on': active }">{{ text }}</span>
</template>

<style scoped>
.tag {
  display: inline-flex;
  padding: 6px 10px;
  border: 1px solid var(--pz-border);
  border-radius: 999px;
  background: #fff;
}
.tag--on { border-color: var(--pz-blue); color: var(--pz-blue); }
</style>
