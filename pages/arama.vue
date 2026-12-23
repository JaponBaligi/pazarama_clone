<script setup lang="ts">
const route = useRoute()
const listing = await useListing({})
usePageSeo('Arama | Pazarama', 'Katalog arama sonuçları, filtre ve sıralama.')
</script>

<template>
  <ListingPanel
    :title="`Arama: ${route.query.q || ''}`"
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
</template>
