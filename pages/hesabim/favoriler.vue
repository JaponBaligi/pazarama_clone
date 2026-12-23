<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
const favorites = useFavoritesStore()
onMounted(() => favorites.hydrate())
usePageSeo('Favorilerim | Pazarama', 'Kaydedilen ürünler')
</script>

<template>
  <div>
    <h1 class="page-title">Favorilerim</h1>
    <BaseSpinner v-if="favorites.loading" />
    <EmptyState v-else-if="favorites.loadError" title="Favoriler yüklenemedi" :text="favorites.loadError" />
    <EmptyState v-else-if="!favorites.products.length" title="Favori yok" text="Beğendiğiniz ürünleri buraya ekleyin." />
    <ProductGrid v-else :products="favorites.products" />
  </div>
</template>
