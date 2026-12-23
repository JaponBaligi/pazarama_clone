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
const accordion = ref<'desc' | 'specs' | 'ship'>('desc')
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

const colors = computed(() => [...new Set(product.value?.variants.map((item) => item.color) || [])])
const sizes = computed(() => [...new Set(product.value?.variants.map((item) => item.size) || [])])
const variant = computed(() => product.value?.variants.find((item) => item.color === color.value && item.size === size.value) || product.value?.variants[0])
const gallery = computed(() => product.value?.images?.length ? product.value.images : (product.value ? [product.value.imageUrl] : []))
const discountPercent = computed(() => {
  if (!product.value?.compareAtKurus || product.value.compareAtKurus <= product.value.priceKurus) return 0
  return Math.round((1 - product.value.priceKurus / product.value.compareAtKurus) * 100)
})
const favorited = computed(() => product.value ? favorites.ids.includes(product.value.id) : false)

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

usePageSeo(() => `${product.value?.name || 'Ürün'} Fiyatları - Pazarama`, () => product.value?.description || 'Ürün detayı')
</script>

<template>
  <div class="container pdp">
    <div v-if="pending" class="pdp__grid">
      <BaseSkeleton />
      <BaseSkeleton />
    </div>
    <EmptyState v-else-if="error || !product" title="Ürün bulunamadı" text="Bu ürün katalogda yok." />
    <template v-else>
      <Breadcrumb :items="[{ label: 'Anasayfa', to: '/' }, { label: product.category?.name || 'Kategori', to: `/kategori/${product.category?.slug}` }, { label: product.brand?.name || 'Marka', to: product.brand ? `/marka/${product.brand.slug}` : undefined }, { label: product.name }]" />
      <h1 class="pdp__title">{{ product.name }}</h1>
      <NuxtLink v-if="product.brand" class="pdp__brand" :to="`/marka/${product.brand.slug}`">{{ product.brand.name }}</NuxtLink>
      <div class="pdp__grid">
        <div class="gallery" :class="{ 'gallery--thumbs': gallery.length > 1 }">
          <div v-if="gallery.length > 1" class="gallery__thumbs">
            <button
              v-for="(image, index) in gallery"
              :key="image"
              type="button"
              class="gallery__thumb"
              :class="{ 'gallery__thumb--on': imageIndex === index }"
              :aria-label="`Görsel ${index + 1}`"
              @click="imageIndex = index"
            >
              <img :src="image" :alt="`${product.name} ${index + 1}`">
            </button>
          </div>
          <div class="gallery__main">
            <img :src="gallery[imageIndex] || product.imageUrl" :alt="product.name" class="gallery__img">
            <button
              type="button"
              class="gallery__wish"
              :class="{ 'gallery__wish--on': favorited }"
              :aria-label="favorited ? 'Favorilerden çıkar' : 'Favorilere ekle'"
              @click="favorites.toggle(product)"
            >
              {{ favorited ? '♥' : '♡' }}
            </button>
          </div>
        </div>
        <div class="buybox">
          <p class="buybox__rating">
            <span class="buybox__stars">★ {{ product.rating.toFixed(1) }}</span>
            <span>({{ product.reviewCount }} değerlendirme)</span>
          </p>
          <div class="buybox__prices">
            <span v-if="product.compareAtKurus" class="buybox__was">{{ formatTry(product.compareAtKurus) }}</span>
            <div class="buybox__now-row">
              <span v-if="product.compareAtKurus" class="buybox__sepette">Sepette</span>
              <span class="buybox__now">{{ formatTry(product.priceKurus) }}</span>
              <span v-if="discountPercent" class="buybox__disc">%{{ discountPercent }}</span>
            </div>
          </div>
          <p class="buybox__ship">1500 TL ve üzeri siparişte kargo ücretsiz</p>
          <div v-if="colors.length" class="buybox__field">
            <span class="buybox__label">Renk: {{ color }}</span>
            <div class="opts">
              <button
                v-for="item in colors"
                :key="item"
                type="button"
                class="opt"
                :class="{ 'opt--on': color === item }"
                @click="color = item"
              >
                {{ item }}
              </button>
            </div>
          </div>
          <div v-if="sizes.length" class="buybox__field">
            <span class="buybox__label">Beden: {{ size }}</span>
            <div class="opts">
              <button
                v-for="item in sizes"
                :key="item"
                type="button"
                class="opt"
                :class="{ 'opt--on': size === item }"
                @click="size = item"
              >
                {{ item }}
              </button>
            </div>
          </div>
          <div class="buybox__field">
            <span class="buybox__label">Adet</span>
            <QuantitySelector v-model="qty" :max="variant?.stock || 1" />
          </div>
          <button class="buybox__cta" type="button" :disabled="!variant" @click="add">Sepete Ekle</button>
          <div v-if="product.seller" class="seller">
            <div class="seller__meta">
              <span class="seller__label">Satıcı:</span>
              <NuxtLink class="seller__name" :to="`/magaza/${product.seller.slug}`">{{ product.seller.name }}</NuxtLink>
            </div>
            <NuxtLink class="seller__go" :to="`/magaza/${product.seller.slug}`">Mağazaya Git</NuxtLink>
          </div>
          <div class="buybox__links">
            <NuxtLink v-if="product.category" :to="`/kategori/${product.category.slug}`">Diğer {{ product.category.name }} ürünleri</NuxtLink>
            <NuxtLink v-if="product.brand" :to="`/marka/${product.brand.slug}`">Tüm {{ product.brand.name }} ürünleri</NuxtLink>
          </div>
        </div>
      </div>

      <div class="acc">
        <button type="button" class="acc__h" @click="accordion = 'desc'">Ürün açıklaması</button>
        <div v-show="accordion === 'desc'" class="acc__b">{{ product.description }}</div>
        <button type="button" class="acc__h" @click="accordion = 'specs'">Ürün özellikleri</button>
        <div v-show="accordion === 'specs'" class="acc__b">
          <ul class="acc__list">
            <li v-if="product.brand"><strong>Marka:</strong> {{ product.brand.name }}</li>
            <li v-if="product.category"><strong>Kategori:</strong> {{ product.category.name }}</li>
            <li><strong>Renk:</strong> {{ colors.join(', ') }}</li>
            <li><strong>Beden:</strong> {{ sizes.join(', ') }}</li>
            <li><strong>SKU:</strong> {{ product.sku }}</li>
          </ul>
        </div>
        <button type="button" class="acc__h" @click="accordion = 'ship'">Kargo ve iade</button>
        <div v-show="accordion === 'ship'" class="acc__b">
          Siparişler örnek kargo adımıyla ilerler. İade talebi hesap sayfasından yönetilir.
        </div>
      </div>

      <section class="reviews">
        <h2>Yorumlar</h2>
        <BaseSpinner v-if="reviewsPending" />
        <EmptyState v-else-if="reviewsError" title="Yorumlar yüklenemedi" :text="reviewsError" />
        <p v-else-if="!reviews.length" class="muted">Bu ürün için henüz yorum yok.</p>
        <article v-for="review in reviews" :key="review.id" class="review">
          <BaseRating :value="review.rating" />
          <p>{{ review.comment }}</p>
        </article>
      </section>

      <section v-if="related?.items.length" class="related">
        <h2>Benzer ürünler</h2>
        <ProductGrid :products="related.items" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.pdp { padding: 12px 0 48px; }
.pdp__title {
  margin: 12px 0 4px;
  font-size: 22px;
  line-height: 1.35;
  color: #1d1e32;
}
.pdp__brand {
  display: inline-block;
  margin-bottom: 8px;
  color: #0137f3;
  font-weight: 700;
  font-size: 14px;
}
.pdp__grid {
  display: grid;
  gap: 28px;
  margin: 16px 0 28px;
}
.pdp :deep(.skeleton) { height: 280px; }
.gallery {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
.gallery--thumbs { grid-template-columns: 72px 1fr; }
.gallery__thumbs {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 590px;
  overflow-y: auto;
}
.gallery__thumb {
  width: 64px;
  height: 80px;
  padding: 4px;
  border: 1px solid var(--pz-border);
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
}
.gallery__thumb--on { border-color: var(--pz-navy); }
.gallery__thumb img { width: 100%; height: 100%; object-fit: contain; }
.gallery__main {
  position: relative;
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
}
.gallery__img { width: 100%; max-height: 590px; object-fit: contain; }
.gallery__wish {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--pz-border);
  background: #fff;
  cursor: pointer;
  font-size: 1.1rem;
  color: var(--pz-text-muted);
}
.gallery__wish--on { color: var(--pz-magenta); border-color: var(--pz-magenta); }
.buybox h1 {
  margin: 4px 0 10px;
  font-size: 1.25rem;
  line-height: 1.35;
  color: var(--pz-navy);
}
.buybox__brand {
  color: var(--pz-magenta);
  font-weight: 700;
  font-size: 0.95rem;
}
.buybox__rating {
  margin: 0 0 12px;
  display: flex;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--pz-text-muted);
}
.buybox__stars { color: #f59e0b; font-weight: 700; }
.buybox__prices { display: grid; gap: 4px; margin-bottom: 10px; }
.buybox__was { color: var(--pz-text-muted); text-decoration: line-through; font-size: 0.9rem; }
.buybox__now-row { display: flex; align-items: baseline; gap: 8px; }
.buybox__sepette { color: var(--pz-magenta); font-size: 0.8rem; font-weight: 700; }
.buybox__now { color: var(--pz-navy); font-weight: 800; font-size: 1.45rem; }
.buybox__disc { color: var(--pz-magenta); font-size: 0.85rem; font-weight: 700; }
.buybox__ship { margin: 0 0 12px; color: var(--pz-success); font-size: 0.85rem; font-weight: 600; }
.buybox__field { margin: 14px 0; display: grid; gap: 8px; }
.buybox__label { font-size: 0.9rem; font-weight: 600; }
.opts { display: flex; flex-wrap: wrap; gap: 8px; }
.opt {
  border: 1px solid var(--pz-border);
  background: #fff;
  border-radius: 4px;
  min-width: 44px;
  padding: 8px 12px;
  cursor: pointer;
  font-weight: 600;
}
.opt--on { border-color: var(--pz-navy); box-shadow: inset 0 0 0 1px var(--pz-navy); }
.buybox__cta {
  width: 100%;
  min-height: 48px;
  border: 0;
  border-radius: var(--pz-radius);
  background: #ff008b;
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}
.buybox__cta:disabled { opacity: 0.55; cursor: not-allowed; }
.seller {
  margin-top: 18px;
  padding: 14px;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #fafafa;
}
.seller__meta { display: flex; flex-wrap: wrap; gap: 6px; font-size: 0.9rem; }
.seller__label { color: var(--pz-text-muted); }
.seller__name { color: var(--pz-navy); font-weight: 700; }
.seller__go { font-size: 0.85rem; font-weight: 700; color: var(--pz-magenta); }
.buybox__links { display: grid; gap: 8px; margin-top: 14px; font-size: 0.9rem; color: #0137f3; }
.acc { display: grid; gap: 0; border: 1px solid var(--pz-border); border-radius: var(--pz-radius); overflow: hidden; }
.acc__h {
  border: 0;
  border-bottom: 1px solid var(--pz-border);
  background: #f7f7f9;
  text-align: left;
  padding: 12px 14px;
  font-weight: 700;
  cursor: pointer;
}
.acc__b { padding: 14px; background: #fff; }
.acc__list { margin: 0; padding-left: 18px; }
.reviews, .related { margin-top: 28px; }
.reviews h2, .related h2 { margin: 0 0 12px; font-size: 20px; }
.review { padding: 12px; margin-top: 8px; border: 1px solid var(--pz-border); border-radius: var(--pz-radius); }
@media (min-width: 900px) {
  .pdp__grid { grid-template-columns: 1.15fr 0.85fr; align-items: start; }
}
@media (max-width: 700px) {
  .gallery--thumbs { grid-template-columns: 1fr; }
  .gallery__thumbs { flex-direction: row; max-height: none; }
}
</style>
