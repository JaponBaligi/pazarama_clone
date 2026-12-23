<script setup lang="ts">
import type { Brand, Product, Seller } from '~/types/catalog'
import {
  categoryFromLiveCode,
  isLiveParentCategory,
  liveBrandFallbacks,
  liveCategoryCode,
  liveProductSku,
  searchQueryFromLiveSlug,
  titleFromLiveSlug,
} from '~/utils/liveRoutes'

const route = useRoute()
const raw = route.params.path
const parts = (Array.isArray(raw) ? raw : [raw]).map((item) => String(item || '')).filter(Boolean)
const first = parts[0] || ''
const last = parts[parts.length - 1] || ''
const plusCampaign = first === 'pazarama-plus' && parts[1] === 'kampanya'
const listingTitle = ref('')
const listingQuery: Record<string, string> = {}

if (parts.length === 1) {
  const sku = liveProductSku(first)
  const categoryCode = liveCategoryCode(first)
  if (sku) {
    try {
      const product = await useApi().get<Product>(`/api/products/${sku}`)
      await navigateTo(`/urun/${product.slug}`, { redirectCode: 301 })
    } catch {
      await navigateTo({ path: '/arama', query: { q: searchQueryFromLiveSlug(first) } }, { redirectCode: 302 })
    }
  } else if (categoryCode && isLiveParentCategory(categoryCode)) {
    await navigateTo(`/kategori/${categoryFromLiveCode(categoryCode)}`, { redirectCode: 301 })
  } else if (categoryCode) {
    listingTitle.value = titleFromLiveSlug(first)
    listingQuery.subcategory = categoryCode
  } else if (!plusCampaign) {
    const api = useApi()
    const [sellers, brands] = await Promise.all([
      api.get<Seller[]>('/api/sellers'),
      api.get<Brand[]>('/api/brands'),
    ])
    if (sellers.some((item) => item.slug === first)) {
      await navigateTo(`/magaza/${first}`, { redirectCode: 301 })
    } else if (brands.some((item) => item.slug === first)) {
      await navigateTo(`/marka/${first}`, { redirectCode: 301 })
    } else if (liveBrandFallbacks[first]) {
      await navigateTo(liveBrandFallbacks[first], { redirectCode: 301 })
    } else {
      throw createError({ statusCode: 404, statusMessage: 'Sayfa bulunamadı', fatal: true })
    }
  }
} else {
  const categoryCode = liveCategoryCode(last)
  if (categoryCode) {
    const api = useApi()
    const [sellers, brands] = await Promise.all([
      api.get<Seller[]>('/api/sellers'),
      api.get<Brand[]>('/api/brands'),
    ])
    listingQuery.subcategory = categoryCode
    if (brands.some((item) => item.slug === first)) listingQuery.brand = first
    else if (sellers.some((item) => item.slug === first)) listingQuery.seller = first
    else listingQuery.brand = first
    listingTitle.value = isLiveParentCategory(categoryCode)
      ? titleFromLiveSlug(first)
      : `${titleFromLiveSlug(first)} ${titleFromLiveSlug(last)}`.trim()
  } else if (!plusCampaign) {
    throw createError({ statusCode: 404, statusMessage: 'Sayfa bulunamadı', fatal: true })
  }
}

const listing = listingTitle.value ? await useListing(listingQuery) : null
const campaignTitle = computed(() => last.replaceAll('-', ' '))
if (listingTitle.value) {
  usePageSeo(() => `${listingTitle.value} | Pazarama`, 'Canlı alt kategori ürün listesi')
} else {
  usePageSeo('Pazarama Plus Kampanya | Pazarama', 'Plus üyelere özel kampanya detayı')
}
</script>

<template>
  <ListingPanel
    v-if="listing"
    :title="listingTitle"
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
  <div v-else-if="plusCampaign" class="container card box">
    <Breadcrumb :items="[{ label: 'Anasayfa', to: '/' }, { label: 'Pazarama Plus', to: '/pazarama-plus' }, { label: 'Kampanya' }]" />
    <h1>{{ campaignTitle }}</h1>
    <p>Plus üyelere özel kampanya. Eğitim klonunda kupon tanımlanmaz; kampanya bilgisi vitrin olarak gösterilir.</p>
    <NuxtLink to="/pazarama-plus">Pazarama Plus sayfasına dön</NuxtLink>
  </div>
  <div v-else />
</template>

<style scoped>
.box { padding: 20px; display: grid; gap: 8px; }
</style>
