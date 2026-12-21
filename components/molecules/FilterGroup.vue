<script setup lang="ts">
defineProps<{ title: string; options: { value: string; label: string }[]; modelValue: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <section class="group">
    <h3>{{ title }}</h3>
    <label v-for="option in options" :key="option.value" class="group__item">
      <input
        type="radio"
        :checked="modelValue === option.value"
        @change="$emit('update:modelValue', option.value)"
      >
      <span>{{ option.label }}</span>
    </label>
  </section>
</template>

<style scoped>
.group { display: grid; gap: 6px; margin-bottom: 16px; }
.group h3 { margin: 0 0 4px; font-size: 0.95rem; }
.group__item { display: flex; gap: 8px; }
</style>
