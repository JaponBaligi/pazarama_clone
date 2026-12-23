<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { data: category, error: categoryError } = await useAsyncData(() => `cat-${slug.value}`, () => useApi().get<{ name: string }>(`/api/categories/${slug.value}`))
if (categoryError.value || !category.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kategori bulunamadı', fatal: true })
}
const listing = await useListing({ category: slug.value })
const heading = computed(() => {
  const q = String(route.query.q || '').trim()
  return q ? `${category.value?.name || 'Kategori'} · ${q}` : (category.value?.name || 'Kategori')
})
usePageSeo(() => `${heading.value} Ürün Çeşitleri | Pazarama`, 'Kategori ürün listesi, filtre ve sıralama.')
</script>

<template>
  <ListingPanel
    :title="heading"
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
