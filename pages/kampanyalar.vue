<script setup lang="ts">
import type { Campaign } from '~/types/catalog'
const { data, pending, error } = await useAsyncData('campaigns', () => useApi().get<Campaign[]>('/api/campaigns'))
usePageSeo('Kampanyalar | Pazar Clone', 'Güncel kampanya listesi')
</script>

<template>
  <div class="container">
    <h1 class="page-title">Kampanyalar</h1>
    <BaseSpinner v-if="pending" />
    <EmptyState v-else-if="error" title="Kampanyalar yüklenemedi" text="API bağlantısını kontrol edin." />
    <EmptyState v-else-if="!(data || []).length" title="Kampanya yok" text="Şu an listelenecek kampanya bulunmuyor." />
    <div v-else class="list">
      <NuxtLink v-for="campaign in data || []" :key="campaign.id" class="card item" :to="`/kampanya/${campaign.slug}`">
        <strong>{{ campaign.title }}</strong>
        <p class="muted">{{ campaign.description }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.list { display: grid; gap: 12px; }
.item { padding: 16px; }
</style>
