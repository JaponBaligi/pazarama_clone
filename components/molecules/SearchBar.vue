<script setup lang="ts">
defineProps<{ modelValue: string; suggestions?: string[] }>()
const emit = defineEmits<{ 'update:modelValue': [value: string]; submit: []; pick: [value: string] }>()
</script>

<template>
  <form class="search" @submit.prevent="emit('submit')">
    <BaseIcon name="search" />
    <BaseInput
      :model-value="modelValue"
      placeholder="Ürün, kategori veya marka ara"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <BaseButton type="submit">Ara</BaseButton>
    <ul v-if="suggestions?.length" class="search__suggest">
      <li v-for="item in suggestions" :key="item">
        <button type="button" @click="emit('pick', item)">{{ item }}</button>
      </li>
    </ul>
  </form>
</template>

<style scoped>
.search { display: flex; gap: 8px; align-items: center; width: 100%; position: relative; }
.search__suggest {
  position: absolute;
  left: 0;
  right: 72px;
  top: calc(100% + 4px);
  margin: 0;
  padding: 6px 0;
  list-style: none;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  z-index: 30;
}
.search__suggest button {
  width: 100%;
  border: 0;
  background: transparent;
  text-align: left;
  padding: 8px 12px;
  cursor: pointer;
}
</style>
