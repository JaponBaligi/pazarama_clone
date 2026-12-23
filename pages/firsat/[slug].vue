<script setup lang="ts">
import type { Campaign } from '~/types/catalog'
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { data, pending, error } = await useAsyncData(() => `deal-${slug.value}`, () => useApi().get<Campaign>(`/api/campaigns/${slug.value}`))
if (error.value || !data.value) {
  throw createError({ statusCode: 404, statusMessage: 'Fırsat bulunamadı', fatal: true })
}
usePageSeo(() => `${data.value?.title || 'Fırsat'} | Pazarama`, () => data.value?.description || 'Fırsat ürünleri')
</script>

<template>
  <div class="container deal-page">
    <BaseSpinner v-if="pending" />
    <EmptyState v-else-if="error || !data" title="Fırsat yok" text="Bu fırsat bulunamadı." />
    <template v-else>
      <Breadcrumb :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Fırsatlar', to: '/firsatlar' }, { label: data.title }]" />
      <h1>{{ data.title }}</h1>
      <p class="muted">{{ data.description }}</p>
      <EmptyState v-if="!(data.items || []).length" title="Ürün yok" text="Bu fırsatta ürün bulunmuyor." />
      <ProductGrid v-else :products="data.items || []" />
    </template>
  </div>
</template>

<style scoped>
.deal-page { padding: 16px 0 40px; }
.deal-page h1 { margin: 12px 0 8px; font-size: 24px; color: #1d1e32; }
.deal-page .muted { margin: 0 0 16px; }
</style>
