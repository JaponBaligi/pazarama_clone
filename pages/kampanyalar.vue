<script setup lang="ts">
import type { Campaign } from '~/types/catalog'
const { data, pending, error } = await useAsyncData('campaigns', () => useApi().get<Campaign[]>('/api/campaigns'))
usePageSeo('Kampanyalar | Pazarama', 'Güncel kampanya listesi')
</script>

<template>
  <div class="container campaigns-page">
    <h1 class="page-title">Kampanyalar</h1>
    <BaseSpinner v-if="pending" />
    <EmptyState v-else-if="error" title="Kampanyalar yüklenemedi" text="API bağlantısını kontrol edin." />
    <EmptyState v-else-if="!(data || []).length" title="Kampanya yok" text="Şu an listelenecek kampanya bulunmuyor." />
    <div v-else class="list">
      <NuxtLink v-for="(campaign, index) in data || []" :key="campaign.id" class="card item" :to="`/kampanya/${campaign.slug}`">
        <img :src="`/images/photos/promo-${(index % 4) + 1}.jpg`" :alt="campaign.title">
        <div>
          <strong>{{ campaign.title }}</strong>
          <p class="muted">{{ campaign.description }}</p>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.campaigns-page { padding: 16px 0 40px; }
.list { display: grid; gap: 12px; }
.item {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 16px;
  padding: 12px;
  align-items: center;
}
.item img {
  width: 220px;
  height: 96px;
  object-fit: cover;
  border-radius: 6px;
}
@media (max-width: 700px) {
  .item { grid-template-columns: 1fr; }
  .item img { width: 100%; height: 140px; }
}
</style>
