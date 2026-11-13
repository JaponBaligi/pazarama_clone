<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import BaseButton from '@/components/atoms/BaseButton.vue'
import ProductCard from '@/components/molecules/ProductCard.vue'
import { api } from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const props = defineProps({ slug: { type: String, required: true } })
const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const cart = useCartStore()

const product = ref(null)
const related = ref([])
const color = ref('')
const size = ref('')
const qty = ref(1)
const accordion = ref('desc')
const adding = ref(false)
const addSuccess = ref(false)
const error = ref('')
const activeImage = ref(0)
const inWishlist = ref(false)
const wishlistBusy = ref(false)

const PLACEHOLDER_OPTS = new Set(['Standart', 'Tek Ebat', 'Tek Renk'])

const variant = computed(() => {
  if (!product.value) return null
  return (
    product.value.variants.find((v) => v.color === color.value && v.size === size.value) ||
    product.value.variants[0]
  )
})

const rating = computed(() => {
  const p = product.value
  if (!p) return null
  const n = Number(p.rating ?? p.rating_avg)
  return Number.isFinite(n) && n > 0 ? n : null
})

const reviewCount = computed(() => {
  const p = product.value
  if (!p) return null
  const n = Number(p.reviewCount ?? p.review_count)
  return Number.isFinite(n) && n > 0 ? n : null
})

const showColors = computed(() => {
  const colors = product.value?.colors || []
  if (!colors.length) return false
  if (colors.length === 1 && PLACEHOLDER_OPTS.has(colors[0])) return false
  return true
})

const showSizes = computed(() => {
  const sizes = product.value?.sizes || []
  if (!sizes.length) return false
  if (sizes.length === 1 && PLACEHOLDER_OPTS.has(sizes[0])) return false
  return true
})

const galleryImages = computed(() => {
  const imgs = product.value?.images
  if (imgs?.length) return imgs
  if (product.value?.imageUrl) return [{ url: product.value.imageUrl, sortOrder: 0 }]
  return []
})

const mainImageUrl = computed(() => {
  const imgs = galleryImages.value
  if (!imgs.length) return null
  return imgs[activeImage.value]?.url ?? imgs[0].url
})

const relatedTitle = computed(() => {
  const name = product.value?.categoryName
  if (name) return `${name} Kategorisinin Çok Satanları`
  return 'Benzer ürünler'
})

const categoryHref = computed(() => {
  const p = product.value
  if (!p?.categorySlug) return null
  if (p.categoryLiveCode) return `/${p.categorySlug}-k-${p.categoryLiveCode}`
  return `/${p.categorySlug}`
})

async function syncWishlistState() {
  inWishlist.value = false
  if (!auth.isLoggedIn || !product.value?.id) return
  try {
    const list = await api.get('/wishlist')
    inWishlist.value = list.some((p) => p.id === product.value.id)
  } catch {
    inWishlist.value = false
  }
}

async function loadRelated() {
  related.value = []
  const p = product.value
  if (!p) return
  const category = p.categorySlug || p.category
  if (!category) return
  try {
    const data = await api.get(
      `/catalog/products?category=${encodeURIComponent(category)}&pageSize=5`
    )
    related.value = (data.items || []).filter((item) => item.slug !== p.slug).slice(0, 5)
  } catch {
    related.value = []
  }
}

async function load() {
  product.value = await api.get(`/catalog/products/${props.slug}`)
  activeImage.value = 0
  color.value = product.value.colors[0] || product.value.variants[0]?.color
  size.value = product.value.sizes[0] || product.value.variants[0]?.size
  await auth.fetchMe()
  await syncWishlistState()
  await loadRelated()
}

function selectImage(i) {
  activeImage.value = i
}

async function toggleWishlist() {
  if (!product.value?.id) return
  if (!auth.isLoggedIn) {
    router.push({ path: '/giris', query: { redirect: route.fullPath } })
    return
  }
  wishlistBusy.value = true
  error.value = ''
  try {
    if (inWishlist.value) {
      await api.del(`/wishlist/${product.value.id}`)
      inWishlist.value = false
    } else {
      await api.post(`/wishlist/${product.value.id}`, {})
      inWishlist.value = true
    }
  } catch (e) {
    error.value = e.message
  } finally {
    wishlistBusy.value = false
  }
}

let addSuccessTimer
async function addToCart() {
  if (!variant.value) return
  adding.value = true
  error.value = ''
  addSuccess.value = false
  clearTimeout(addSuccessTimer)
  try {
    await cart.addItem(variant.value.id, qty.value)
    addSuccess.value = true
    addSuccessTimer = setTimeout(() => {
      addSuccess.value = false
    }, 2500)
  } catch (e) {
    error.value = e.message
  } finally {
    adding.value = false
  }
}

onMounted(load)
watch(() => props.slug, load)
</script>

<template>
  <div v-if="product" class="container pdp">
    <nav class="pdp__bc" aria-label="Breadcrumb">
      <RouterLink to="/">Ana Sayfa</RouterLink>
      <span>/</span>
      <RouterLink v-if="categoryHref" :to="categoryHref">
        {{ product.categoryName || product.categorySlug }}
      </RouterLink>
      <template v-if="product.brandSlug">
        <span>/</span>
        <RouterLink :to="`/marka/${product.brandSlug}`">{{ product.brand }}</RouterLink>
      </template>
      <span>/</span>
      <span class="pdp__bc-current">{{ product.name }}</span>
    </nav>

    <div class="pdp__grid">
      <div class="gallery" :class="{ 'gallery--thumbs': galleryImages.length > 1 }">
        <div v-if="galleryImages.length > 1" class="gallery__thumbs">
          <button
            v-for="(img, i) in galleryImages"
            :key="i"
            type="button"
            class="gallery__thumb"
            :class="{ 'gallery__thumb--on': activeImage === i }"
            :aria-label="`Görsel ${i + 1}`"
            @click="selectImage(i)"
          >
            <img :src="img.url" :alt="product.name" />
          </button>
        </div>
        <div class="gallery__main">
          <img v-if="mainImageUrl" :src="mainImageUrl" :alt="product.name" class="gallery__img" />
          <button
            type="button"
            class="gallery__wish"
            :class="{ 'gallery__wish--on': inWishlist }"
            :disabled="wishlistBusy"
            :aria-label="inWishlist ? 'Favorilerden çıkar' : 'Favorilere ekle'"
            @click="toggleWishlist"
          >
            {{ inWishlist ? '♥' : '♡' }}
          </button>
        </div>
      </div>

      <div class="buybox">
        <RouterLink
          v-if="product.brandSlug"
          class="buybox__brand"
          :to="`/marka/${product.brandSlug}`"
        >
          {{ product.brand }}
        </RouterLink>
        <p v-else class="buybox__brand">{{ product.brand }}</p>

        <h1>{{ product.name }}</h1>

        <p v-if="product.socialProof" class="buybox__proof">{{ product.socialProof }}</p>
        <p v-else-if="rating != null || reviewCount != null" class="buybox__rating">
          <span v-if="rating != null" class="buybox__stars">★ {{ rating.toFixed(1) }}</span>
          <span v-if="reviewCount != null" class="buybox__reviews"
            >({{ reviewCount }} değerlendirme)</span
          >
        </p>

        <div class="buybox__prices">
          <span v-if="product.compareAtLabel" class="buybox__was">{{ product.compareAtLabel }}</span>
          <div class="buybox__now-row">
            <span v-if="product.compareAtLabel" class="buybox__sepette">Sepette</span>
            <span class="buybox__now">{{ product.priceLabel }}</span>
            <span v-if="product.discountPercent" class="buybox__disc"
              >%{{ product.discountPercent }}</span
            >
          </div>
          <p v-if="product.plusPriceLabel" class="buybox__plus">
            Plus ile <strong>{{ product.plusPriceLabel }}</strong>
          </p>
        </div>

        <p v-if="product.freeShipping" class="buybox__ship">Ücretsiz Teslimat</p>

        <div v-if="showColors" class="buybox__field">
          <span class="buybox__label">Renk ({{ product.colors.length }}) : {{ color }}</span>
          <div class="opts">
            <button
              v-for="c in product.colors"
              :key="c"
              type="button"
              class="opt"
              :class="{ 'opt--on': color === c }"
              @click="color = c"
            >
              {{ c }}
            </button>
          </div>
        </div>

        <div v-if="showSizes" class="buybox__field">
          <span class="buybox__label">Beden/Yaş ({{ product.sizes.length }}) : {{ size }}</span>
          <div class="opts">
            <button
              v-for="s in product.sizes"
              :key="s"
              type="button"
              class="opt"
              :class="{ 'opt--on': size === s }"
              @click="size = s"
            >
              {{ s }}
            </button>
          </div>
        </div>

        <div class="buybox__field buybox__field--qty">
          <span class="buybox__label">Adet</span>
          <input
            v-model.number="qty"
            class="qty"
            type="number"
            min="1"
            :max="variant?.stock || 1"
          />
        </div>

        <p v-if="error" class="err">{{ error }}</p>
        <p v-if="addSuccess" class="toast">Ürün sepete eklendi.</p>

        <div class="buybox__actions">
          <BaseButton class="buybox__cta" :disabled="adding || !variant" @click="addToCart">
            {{ addSuccess ? 'Sepete eklendi ✓' : adding ? 'Ekleniyor…' : 'Sepete Ekle' }}
          </BaseButton>
        </div>

        <div v-if="product.sellerName" class="seller">
          <div class="seller__meta">
            <span class="seller__label">Satıcı:</span>
            <RouterLink
              v-if="product.sellerSlug"
              class="seller__name"
              :to="`/magaza/${product.sellerSlug}`"
            >
              {{ product.sellerName }}
            </RouterLink>
            <span v-else class="seller__name">{{ product.sellerName }}</span>
          </div>
          <RouterLink
            v-if="product.sellerSlug"
            class="seller__go"
            :to="`/magaza/${product.sellerSlug}`"
          >
            Mağazaya Git
          </RouterLink>
        </div>

        <div class="buybox__links">
          <RouterLink v-if="categoryHref" :to="categoryHref">
            Diğer {{ product.categoryName || 'kategori' }} ürünleri
          </RouterLink>
          <RouterLink v-if="product.brandSlug" :to="`/marka/${product.brandSlug}`">
            Tüm {{ product.brand }} Ürünleri
          </RouterLink>
        </div>
      </div>
    </div>

    <div class="acc">
      <button type="button" class="acc__h" @click="accordion = 'desc'">Ürün açıklaması</button>
      <div v-show="accordion === 'desc'" class="acc__b">{{ product.description }}</div>
      <button type="button" class="acc__h" @click="accordion = 'specs'">Ürün özellikleri</button>
      <div v-show="accordion === 'specs'" class="acc__b">
        <ul class="acc__list">
          <li v-if="product.brand"><strong>Marka:</strong> {{ product.brand }}</li>
          <li v-if="product.categoryName"><strong>Kategori:</strong> {{ product.categoryName }}</li>
          <li v-if="showColors"><strong>Renk:</strong> {{ product.colors.join(', ') }}</li>
          <li v-if="showSizes"><strong>Beden:</strong> {{ product.sizes.join(', ') }}</li>
          <li><strong>SKU:</strong> {{ product.sku }}</li>
        </ul>
      </div>
      <button type="button" class="acc__h" @click="accordion = 'ship'">Kargo &amp; iade</button>
      <div v-show="accordion === 'ship'" class="acc__b">
        1500 TL ve üzeri siparişlerde kargo bedava. İade süreci hesap sayfasından yönetilir. Hızlı
        kargo seçenekleri satıcıya göre değişebilir.
      </div>
    </div>

    <section v-if="related.length" class="related">
      <h2 class="related__title">{{ relatedTitle }}</h2>
      <div class="related__grid">
        <ProductCard v-for="p in related" :key="p.id" :product="p" />
      </div>
    </section>
  </div>
  <p v-else class="container">Yükleniyor…</p>
</template>

<style scoped>
.pdp {
  padding: 16px 0 48px;
}
.pdp__bc {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  margin-bottom: 16px;
  font-size: 0.8rem;
  color: var(--pz-text-muted);
}
.pdp__bc a {
  color: var(--pz-text-muted);
  text-decoration: none;
}
.pdp__bc a:hover {
  color: var(--pz-magenta);
  text-decoration: underline;
}
.pdp__bc-current {
  color: var(--pz-text);
  max-width: 40ch;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pdp__grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 28px;
  align-items: start;
}
.gallery {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  background: #fff;
}
/* Thumb column only when multiple images — otherwise main sat in the 72px track */
.gallery--thumbs {
  grid-template-columns: 72px 1fr;
}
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
  flex-shrink: 0;
}
.gallery__thumb--on {
  border-color: var(--pz-navy);
}
.gallery__thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.gallery__main {
  position: relative;
  min-height: 480px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  background: #fff;
}
.gallery__img {
  width: 100%;
  max-height: 590px;
  object-fit: contain;
}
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
  line-height: 1;
  color: var(--pz-text-muted);
}
.gallery__wish--on {
  color: var(--pz-magenta);
  border-color: var(--pz-magenta);
}
.gallery__wish:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.buybox h1 {
  margin: 4px 0 10px;
  font-size: 1.25rem;
  line-height: 1.35;
  font-weight: 700;
  color: var(--pz-navy);
}
.buybox__brand {
  margin: 0;
  color: var(--pz-magenta);
  font-weight: 700;
  font-size: 0.95rem;
  text-decoration: none;
  display: inline-block;
}
.buybox__brand:hover {
  text-decoration: underline;
}
.buybox__proof,
.buybox__rating {
  margin: 0 0 12px;
  font-size: 0.85rem;
  color: var(--pz-text-muted);
}
.buybox__stars {
  color: #f59e0b;
  font-weight: 700;
}
.buybox__prices {
  display: grid;
  gap: 4px;
  margin-bottom: 10px;
}
.buybox__was {
  color: var(--pz-text-muted);
  text-decoration: line-through;
  font-size: 0.9rem;
}
.buybox__now-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.buybox__sepette {
  color: var(--pz-magenta);
  font-size: 0.8rem;
  font-weight: 700;
}
.buybox__now {
  color: var(--pz-navy);
  font-weight: 800;
  font-size: 1.45rem;
}
.buybox__disc {
  color: var(--pz-magenta);
  font-size: 0.85rem;
  font-weight: 700;
}
.buybox__plus {
  margin: 2px 0 0;
  color: #7c3aed;
  font-size: 0.95rem;
}
.buybox__plus strong {
  font-weight: 800;
}
.buybox__ship {
  margin: 0 0 12px;
  color: var(--pz-success);
  font-size: 0.85rem;
  font-weight: 600;
}
.buybox__field {
  margin: 14px 0;
  display: grid;
  gap: 8px;
}
.buybox__label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--pz-text);
}
.opts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.opt {
  border: 1px solid var(--pz-border);
  background: #fff;
  border-radius: 4px;
  min-width: 44px;
  padding: 8px 12px;
  cursor: pointer;
  font-weight: 600;
}
.opt--on {
  border-color: var(--pz-navy);
  box-shadow: inset 0 0 0 1px var(--pz-navy);
}
.qty {
  width: 88px;
  padding: 8px;
  border-radius: 6px;
  border: 1px solid var(--pz-border);
}
.err {
  color: var(--pz-danger);
}
.toast {
  margin: 0 0 8px;
  font-size: 0.9rem;
  color: #059669;
  font-weight: 600;
}
.buybox__actions {
  display: grid;
  gap: 10px;
  margin-top: 8px;
}
.buybox__cta :deep(button),
.buybox__cta {
  background: var(--pz-pink) !important;
  border-color: var(--pz-pink) !important;
  color: #fff !important;
  font-weight: 700;
  min-height: 48px;
  width: 100%;
}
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
.seller__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
}
.seller__label {
  color: var(--pz-text-muted);
}
.seller__name {
  color: var(--pz-navy);
  font-weight: 700;
  text-decoration: none;
}
.seller__name:hover {
  color: var(--pz-magenta);
}
.seller__go {
  flex-shrink: 0;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--pz-magenta);
  text-decoration: none;
}
.seller__go:hover {
  text-decoration: underline;
}
.buybox__links {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 18px;
  font-size: 0.85rem;
}
.buybox__links a {
  color: var(--pz-magenta);
  font-weight: 600;
  text-decoration: none;
}
.buybox__links a:hover {
  text-decoration: underline;
}
.acc {
  margin-top: 28px;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
}
.acc__h {
  width: 100%;
  text-align: left;
  border: 0;
  border-bottom: 1px solid var(--pz-border);
  background: transparent;
  padding: 14px 16px;
  font-weight: 700;
  cursor: pointer;
}
.acc__b {
  padding: 12px 16px 18px;
  color: var(--pz-text-muted);
  line-height: 1.5;
}
.acc__list {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 6px;
}
.related {
  margin-top: 32px;
}
.related__title {
  margin: 0 0 16px;
  font-size: 1.15rem;
}
.related__grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--pz-grid-gap);
}
@media (max-width: 900px) {
  .pdp__grid {
    grid-template-columns: 1fr;
  }
  .gallery {
    grid-template-columns: 1fr;
  }
  .gallery__thumbs {
    flex-direction: row;
    max-height: none;
    overflow-x: auto;
  }
  .related__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
