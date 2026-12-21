<script setup lang="ts">
import type { Product } from '~/types/catalog'
import type { Review } from '~/types/commerce'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const qty = ref(1)
const color = ref('')
const size = ref('')
const imageIndex = ref(0)
const reviews = ref<Review[]>([])
const reviewsPending = ref(true)
const reviewsError = ref('')

const { data: product, pending, error } = await useAsyncData(() => `product-${slug.value}`, () => useApi().get<Product>(`/api/products/${slug.value}`))
if (error.value || !product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı', fatal: true })
}
const { data: related } = await useAsyncData(() => `related-${slug.value}`, () => useApi().get<{ items: Product[] }>(`/api/products/${slug.value}/related`))

watch(product, (value) => {
  color.value = value?.variants[0]?.color || ''
  size.value = value?.variants[0]?.size || ''
  imageIndex.value = 0
}, { immediate: true })

const variant = computed(() => product.value?.variants.find((item) => item.color === color.value && item.size === size.value) || product.value?.variants[0])
const gallery = computed(() => product.value?.images?.length ? product.value.images : (product.value ? [product.value.imageUrl] : []))

onMounted(async () => {
  reviewsPending.value = true
  reviewsError.value = ''
  try {
    if (product.value) reviews.value = await useUserData().listReviewsByProduct(product.value.id)
  } catch (err) {
    reviewsError.value = err instanceof Error ? err.message : 'Yorumlar yüklenemedi.'
  } finally {
    reviewsPending.value = false
  }
})

async function add() {
  if (!product.value || !variant.value) return
  await cart.add(product.value, variant.value, qty.value)
  ui.toast('Ürün sepete eklendi.', 'success')
  ui.miniCartOpen = true
}

usePageSeo(() => `${product.value?.name || 'Ürün'} | Pazar Clone`, () => product.value?.description || 'Ürün detayı')
</script>

<template>
  <div class="container">
    <div v-if="pending" class="detail">
      <BaseSkeleton />
      <BaseSkeleton />
    </div>
    <EmptyState v-else-if="error || !product" title="Ürün bulunamadı" text="Bu ürün katalogda yok." />
    <template v-else>
      <Breadcrumb :items="[{ label: 'Ana sayfa', to: '/' }, { label: product.category?.name || 'Kategori', to: `/kategori/${product.category?.slug}` }, { label: product.name }]" />
      <div class="detail">
        <div>
          <img :src="gallery[imageIndex] || product.imageUrl" :alt="product.name">
          <div class="thumbs">
            <button v-for="(image, index) in gallery" :key="image" type="button" :class="{ active: imageIndex === index }" @click="imageIndex = index">
              <img :src="image" :alt="`${product.name} ${index + 1}`">
            </button>
          </div>
        </div>
        <div class="detail__buy">
          <h1>{{ product.name }}</h1>
          <ProductRating :rating="product.rating" :count="product.reviewCount" />
          <ProductPrice :kurus="product.priceKurus" :compare-at="product.compareAtKurus" />
          <p>{{ product.description }}</p>
          <p v-if="product.seller" class="muted">
            Satıcı: <NuxtLink :to="`/magaza/${product.seller.slug}`">{{ product.seller.name }}</NuxtLink>
          </p>
          <FormField label="Renk">
            <BaseSelect v-model="color" :options="[...new Set(product.variants.map((item) => item.color))].map((item) => ({ value: item, label: item }))" />
          </FormField>
          <FormField label="Beden">
            <BaseSelect v-model="size" :options="[...new Set(product.variants.map((item) => item.size))].map((item) => ({ value: item, label: item }))" />
          </FormField>
          <QuantitySelector v-model="qty" :max="variant?.stock || 1" />
          <div class="detail__actions">
            <BaseButton @click="add">Sepete ekle</BaseButton>
            <BaseButton variant="ghost" @click="favorites.toggle(product)">Favori</BaseButton>
          </div>
        </div>
      </div>
      <section>
        <h2>Yorumlar</h2>
        <BaseSpinner v-if="reviewsPending" />
        <EmptyState v-else-if="reviewsError" title="Yorumlar yüklenemedi" :text="reviewsError" />
        <p v-else-if="!reviews.length" class="muted">Bu ürün için henüz yorum yok.</p>
        <article v-for="review in reviews" :key="review.id" class="card review">
          <BaseRating :value="review.rating" />
          <p>{{ review.comment }}</p>
        </article>
      </section>
      <section>
        <h2>Benzer ürünler</h2>
        <ProductGrid :products="related?.items || []" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.detail { display: grid; gap: 20px; margin: 16px 0 28px; }
.detail img { width: 100%; background: #fff; border-radius: var(--pz-radius); }
.detail :deep(.skeleton) { height: 280px; }
.detail__buy { display: grid; gap: 10px; }
.detail__actions { display: flex; gap: 8px; }
.thumbs { display: flex; gap: 8px; margin-top: 8px; }
.thumbs button { border: 1px solid var(--pz-border); padding: 0; background: #fff; width: 64px; cursor: pointer; }
.thumbs button.active { border-color: var(--pz-blue); }
.review { padding: 12px; margin-top: 8px; }
@media (min-width: 768px) {
  .detail { grid-template-columns: 1fr 1fr; }
}
</style>
