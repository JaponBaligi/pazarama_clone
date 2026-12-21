<script setup lang="ts">
import type { Campaign } from '~/types/catalog'
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { data, pending, error } = await useAsyncData(() => `campaign-${slug.value}`, () => useApi().get<Campaign>(`/api/campaigns/${slug.value}`))
if (error.value || !data.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kampanya bulunamadı', fatal: true })
}
usePageSeo(() => `${data.value?.title || 'Kampanya'} | Pazar Clone`, () => data.value?.description || 'Kampanya ürünleri')
</script>

<template>
  <div class="container">
    <BaseSpinner v-if="pending" />
    <EmptyState v-else-if="error || !data" title="Kampanya yok" text="Bu kampanya bulunamadı." />
    <template v-else>
      <h1 class="page-title">{{ data.title }}</h1>
      <p class="muted">{{ data.description }}</p>
      <EmptyState v-if="!(data.items || []).length" title="Ürün yok" text="Bu kampanyada ürün bulunmuyor." />
      <ProductGrid v-else :products="data.items || []" />
    </template>
  </div>
</template>
