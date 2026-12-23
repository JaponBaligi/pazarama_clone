<script setup lang="ts">
import type { Campaign } from '~/types/catalog'

const { data: campaigns } = await useAsyncData('deals-campaigns', () => useApi().get<Campaign[]>('/api/campaigns'))
const listing = await useListing({ deal: '1' })
usePageSeo('Fırsatlar | Pazarama', 'Günün fırsat ürünleri ve kampanyalar')
</script>

<template>
  <div class="deals">
    <div class="container">
      <div class="deals__campaigns">
        <NuxtLink
          v-for="campaign in campaigns || []"
          :key="campaign.id"
          class="deals__card"
          :to="campaign.slug.includes('firsat') || campaign.slug.includes('advent') || campaign.slug.includes('boyner') ? `/firsat/${campaign.slug}` : `/kampanya/${campaign.slug}`"
        >
          <strong>{{ campaign.title }}</strong>
          <span>{{ campaign.description }}</span>
        </NuxtLink>
      </div>
    </div>
    <ListingPanel
      title="Fırsatlar"
      :pending="listing.pending.value"
      :error="listing.error.value"
      :products="listing.data.value?.list.items || []"
      :facets="listing.data.value?.facets || { brands: [], colors: [], sizes: [] }"
      :page="listing.page.value"
      :total-pages="listing.data.value?.list.totalPages || 1"
      :total="listing.data.value?.list.total || 0"
      :brand="listing.brand.value"
      :color="listing.color.value"
      :size="listing.size.value"
      :sort="listing.sort.value"
      :min-price="listing.minPrice.value"
      :max-price="listing.maxPrice.value"
      @brand="listing.patch({ brand: $event })"
      @color="listing.patch({ color: $event })"
      @size="listing.patch({ size: $event })"
      @sort="listing.patch({ sort: $event })"
      @page="listing.patch({ page: String($event) })"
      @price="listing.patchPrice($event)"
    />
  </div>
</template>

<style scoped>
.deals__campaigns {
  display: grid;
  gap: 12px;
  padding-top: 16px;
  margin-bottom: 8px;
}
.deals__card {
  display: grid;
  gap: 4px;
  padding: 16px;
  border: 1px solid var(--pz-border);
  border-radius: 8px;
  background: #fff;
}
.deals__card span { color: #555665; font-size: 13px; }
@media (min-width: 800px) {
  .deals__campaigns { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
</style>
