<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { data: brand, error: brandError } = await useAsyncData(() => `brand-${slug.value}`, () => useApi().get<{ name: string }>(`/api/brands/${slug.value}`))
if (brandError.value || !brand.value) {
  throw createError({ statusCode: 404, statusMessage: 'Marka bulunamadı', fatal: true })
}
const listing = await useListing({ brand: slug.value })
usePageSeo(() => `${brand.value?.name || 'Marka'} | Pazarama`, 'Markaya ait ürün listesi.')
</script>

<template>
  <ListingPanel
    :title="brand?.name || 'Marka'"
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
