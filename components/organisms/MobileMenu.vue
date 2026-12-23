<script setup lang="ts">
const ui = useUiStore()
const catalog = useCatalogStore()
const auth = useAuthStore()
</script>

<template>
  <div v-if="ui.mobileMenuOpen" class="overlay" @click.self="ui.mobileMenuOpen = false">
    <aside class="menu">
      <BaseButton variant="ghost" @click="ui.mobileMenuOpen = false">Kapat</BaseButton>
      <button v-if="!auth.isLoggedIn" class="menu__account" type="button" @click="ui.mobileMenuOpen = false; ui.loginModalOpen = true">
        Giriş Yap / Üye Ol
      </button>
      <NuxtLink v-else to="/hesabim" @click="ui.mobileMenuOpen = false">Hesabım</NuxtLink>
      <NuxtLink to="/hesabim/favoriler" @click="ui.mobileMenuOpen = false">Favorilerim</NuxtLink>
      <NuxtLink to="/sepet" @click="ui.mobileMenuOpen = false">Sepetim</NuxtLink>
      <NuxtLink to="/kampanyalar" @click="ui.mobileMenuOpen = false">Kampanyalar</NuxtLink>
      <NuxtLink v-for="category in catalog.categories" :key="category.id" :to="`/kategori/${category.slug}`" @click="ui.mobileMenuOpen = false">
        {{ category.name }}
      </NuxtLink>
    </aside>
  </div>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; background: rgba(0,0,0,.35); z-index: 60; }
.menu { width: min(100%, 320px); height: 100%; background: #fff; padding: 16px; display: grid; gap: 10px; align-content: start; }
.menu__account {
  border: 0;
  background: transparent;
  text-align: left;
  padding: 0;
  cursor: pointer;
  font: inherit;
}
</style>
