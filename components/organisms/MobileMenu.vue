<script setup lang="ts">
const ui = useUiStore()
const catalog = useCatalogStore()
</script>

<template>
  <div v-if="ui.mobileMenuOpen" class="overlay" @click.self="ui.mobileMenuOpen = false">
    <aside class="menu">
      <BaseButton variant="ghost" @click="ui.mobileMenuOpen = false">Kapat</BaseButton>
      <NuxtLink v-for="category in catalog.categories" :key="category.id" :to="`/kategori/${category.slug}`" @click="ui.mobileMenuOpen = false">
        {{ category.name }}
      </NuxtLink>
    </aside>
  </div>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; background: rgba(0,0,0,.35); z-index: 40; }
.menu { width: min(100%, 320px); height: 100%; background: #fff; padding: 16px; display: grid; gap: 10px; align-content: start; }
</style>
