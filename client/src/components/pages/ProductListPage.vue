<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import ProductCard from '@/components/molecules/ProductCard.vue'
import ProductShelf from '@/components/organisms/ProductShelf.vue'
import StoreHubChrome from '@/components/organisms/StoreHubChrome.vue'
import { api } from '@/services/api'
import { getDealsPage } from '@/data/dealsPages'
import { getCollectionPage } from '@/data/collectionPages'
import { getHubMeta } from '@/data/storeHubMeta'
import { topCategories } from '@/data/navMenus'

const route = useRoute()
const router = useRouter()

const props = defineProps({
  mode: { type: String, required: true },
  slug: { type: String, default: '' },
  liveCode: { type: String, default: '' },
  q: { type: String, default: '' },
})

const items = ref([])
const total = ref(0)
const page = ref(1)
const sort = ref('popular')
const filtersOpen = ref(true)
const brands = ref([])
const sellers = ref([])
const colors = ref([])
const sizes = ref([])
const genders = ref([])
const selectedBrand = ref('')
const selectedSeller = ref('')
const selectedColor = ref('')
const selectedSize = ref('')
const selectedGender = ref('')
const minPriceTl = ref('')
const maxPriceTl = ref('')
const loading = ref(false)
const skipRouteWatch = ref(false)

const SORT_VALUES = ['popular', 'price_asc', 'price_desc', 'newest']

/** Live Pazarama uses ?siralama=cok-satanlar on store links. */
const SIRALAMA_MAP = {
  'cok-satanlar': 'popular',
  'en-cok-satanlar': 'popular',
  'fiyat-artan': 'price_asc',
  'fiyat-azalan': 'price_desc',
  'en-yeni': 'newest',
}

function kurusFromQuery(value) {
  if (value === undefined || value === null || value === '') return ''
  const k = Number(value)
  if (!Number.isFinite(k)) return ''
  return String(k / 100)
}

function tlToKurus(tl) {
  if (tl === '' || tl == null) return null
  const n = Number(tl)
  if (!Number.isFinite(n) || n < 0) return null
  return Math.round(n * 100)
}

function resolveSort(q = route.query) {
  if (SORT_VALUES.includes(String(q.sort))) return String(q.sort)
  const mapped = SIRALAMA_MAP[String(q.siralama || '')]
  return mapped || 'popular'
}

function applyRouteQuery(q = route.query) {
  skipRouteWatch.value = true
  page.value = Math.max(1, Number(q.page) || 1)
  sort.value = resolveSort(q)
  selectedBrand.value = q.brand ? String(q.brand) : ''
  selectedSeller.value = q.seller ? String(q.seller) : ''
  selectedColor.value = q.color ? String(q.color) : ''
  selectedSize.value = q.size ? String(q.size) : ''
  selectedGender.value = q.gender ? String(q.gender) : ''
  minPriceTl.value = kurusFromQuery(q.minPrice)
  maxPriceTl.value = kurusFromQuery(q.maxPrice)
  queueMicrotask(() => {
    skipRouteWatch.value = false
  })
}

function applyPriceFilter() {
  replaceRouteQuery({ resetPage: true })
}

function buildRouterQuery() {
  const q = {}
  const searchQ =
    props.mode === 'search' ? props.q || route.query.q : route.query.q
  if (searchQ) q.q = String(searchQ)
  if (page.value > 1) q.page = String(page.value)
  if (sort.value !== 'popular') q.sort = sort.value
  if (selectedBrand.value && props.mode !== 'brand') q.brand = selectedBrand.value
  if (selectedSeller.value && props.mode !== 'seller') q.seller = selectedSeller.value
  if (selectedColor.value) q.color = selectedColor.value
  if (selectedSize.value) q.size = selectedSize.value
  if (selectedGender.value) q.gender = selectedGender.value
  const minK = tlToKurus(minPriceTl.value)
  const maxK = tlToKurus(maxPriceTl.value)
  if (minK != null) q.minPrice = String(minK)
  if (maxK != null) q.maxPrice = String(maxK)
  return q
}

function replaceRouteQuery({ resetPage = false } = {}) {
  if (skipRouteWatch.value) return
  skipRouteWatch.value = true
  if (resetPage) page.value = 1
  router.replace({ query: buildRouterQuery() }).then(() => {
    load()
    queueMicrotask(() => {
      skipRouteWatch.value = false
    })
  })
}

const isHub = computed(() => props.mode === 'seller' || props.mode === 'brand')

const hubMeta = computed(() =>
  isHub.value ? getHubMeta(props.slug, props.mode) : null
)

const title = computed(() => {
  if (props.mode === 'deals') return getDealsPage(props.slug).title
  if (props.mode === 'search') return `Arama: ${props.q || ''}`
  if (props.mode === 'seller' || props.mode === 'brand') {
    return hubMeta.value?.name || props.slug
  }
  if (props.mode === 'category') {
    return topCategories.find((c) => c.slug === props.slug)?.name || props.slug
  }
  return getCollectionPage(props.slug).title
})

const chips = computed(() => (props.mode === 'deals' ? getDealsPage(props.slug).chips : []))

const hubFeatured = computed(() => (isHub.value ? items.value.slice(0, 8) : []))
const hubFeaturedTitle = computed(() =>
  isHub.value ? `${hubMeta.value?.name || title.value} Öne Çıkan Ürünler` : ''
)

function buildQuery() {
  const params = new URLSearchParams()
  params.set('page', String(page.value))
  params.set('pageSize', '24')
  if (sort.value === 'price_asc') params.set('sort', 'price_asc')
  if (sort.value === 'price_desc') params.set('sort', 'price_desc')
  if (sort.value === 'newest') params.set('sort', 'newest')
  if (selectedBrand.value && props.mode !== 'brand') params.set('brand', selectedBrand.value)
  if (selectedSeller.value && props.mode !== 'seller') params.set('seller', selectedSeller.value)
  if (selectedColor.value) params.set('color', selectedColor.value)
  if (selectedSize.value) params.set('size', selectedSize.value)
  if (selectedGender.value) params.set('gender', selectedGender.value)
  const minK = tlToKurus(minPriceTl.value)
  const maxK = tlToKurus(maxPriceTl.value)
  if (minK != null) params.set('minPrice', String(minK))
  if (maxK != null) params.set('maxPrice', String(maxK))

  const hubSearch = route.query.q ? String(route.query.q) : ''

  if (props.mode === 'deals') {
    const cfg = getDealsPage(props.slug)
    Object.entries(cfg.defaults || {}).forEach(([k, v]) => params.set(k, String(v)))
    filtersOpen.value = cfg.filtersOpen !== false
  } else if (props.mode === 'category') {
    params.set('category', props.slug)
    filtersOpen.value = true
  } else if (props.mode === 'search') {
    if (props.q) params.set('q', props.q)
  } else if (props.mode === 'seller') {
    params.set('seller', props.slug)
    if (hubSearch) params.set('q', hubSearch)
  } else if (props.mode === 'brand') {
    params.set('brand', props.slug)
    if (hubSearch) params.set('q', hubSearch)
  } else if (props.mode === 'collection') {
    const cfg = getCollectionPage(props.slug)
    params.set('collection', cfg.collection)
    filtersOpen.value = !!cfg.filtersOpen
  }
  return params
}

function onHubSearch(term) {
  const next = { ...buildRouterQuery() }
  if (term) next.q = term
  else delete next.q
  delete next.page
  page.value = 1
  skipRouteWatch.value = true
  router.replace({ query: next }).then(() => {
    load()
    queueMicrotask(() => {
      skipRouteWatch.value = false
    })
  })
}

async function load() {
  loading.value = true
  try {
    const params = buildQuery()
    const data = await api.get(`/catalog/products?${params}`)
    items.value = data.items
    total.value = data.total
    const facets = await api.get(`/catalog/facets?${params}`)
    brands.value = facets.brands || []
    sellers.value = facets.sellers || []
    colors.value = facets.colors || []
    sizes.value = facets.sizes || []
    genders.value = facets.genders || []
  } finally {
    loading.value = false
  }
}

watch(
  () => route.query,
  () => {
    if (skipRouteWatch.value) return
    applyRouteQuery()
    load()
  },
  { immediate: true, deep: true }
)

watch(
  () => [props.mode, props.slug, props.q],
  () => load()
)

watch(
  [sort, selectedBrand, selectedSeller, selectedColor, selectedSize, selectedGender],
  () => {
    if (skipRouteWatch.value) return
    replaceRouteQuery({ resetPage: true })
  }
)

watch(page, () => {
  if (skipRouteWatch.value) return
  replaceRouteQuery({ resetPage: false })
})
</script>

<template>
  <div class="plp-page">
    <StoreHubChrome
      v-if="isHub && hubMeta"
      :name="hubMeta.name"
      :logo-img="hubMeta.logoImg"
      :banner-img="hubMeta.bannerImg"
      :rating="hubMeta.rating"
      :badge="hubMeta.badge"
      :product-count="total"
      :mode="mode"
      :initial-query="String(route.query.q || '')"
      @search="onHubSearch"
    />

    <div v-if="hubFeatured.length" class="hub-featured">
      <div class="container">
        <ProductShelf :title="hubFeaturedTitle" :items="hubFeatured" />
      </div>
    </div>

    <div class="container plp">
    <header v-if="!isHub" class="plp__head">
      <h1>{{ title }}</h1>
      <p>{{ total }} ürün</p>
    </header>

    <div v-if="chips.length" class="chip-row">
      <RouterLink v-for="chip in chips" :key="chip.to" class="chip" :to="chip.to">
        {{ chip.label }}
      </RouterLink>
    </div>

    <div class="plp__layout" :style="{ '--open': filtersOpen ? 1 : 0 }">
      <aside class="filters" :class="{ 'filters--open': filtersOpen }">
        <button class="filters__toggle" type="button" @click="filtersOpen = !filtersOpen">
          Filtreler
        </button>
        <div class="filters__panel">
          <section class="filters__section">
            <h3>Fiyat (TL)</h3>
            <div class="filters__price">
              <input
                v-model="minPriceTl"
                type="number"
                min="0"
                step="0.01"
                placeholder="Min"
                inputmode="decimal"
                @change="applyPriceFilter"
              />
              <span>–</span>
              <input
                v-model="maxPriceTl"
                type="number"
                min="0"
                step="0.01"
                placeholder="Max"
                inputmode="decimal"
                @change="applyPriceFilter"
              />
            </div>
          </section>
          <section class="filters__section">
            <h3>Marka</h3>
            <label class="filters__item">
              <input v-model="selectedBrand" type="radio" value="" />
              Tümü
            </label>
            <label v-for="b in brands" :key="b.slug" class="filters__item">
              <input v-model="selectedBrand" type="radio" :value="b.slug" />
              {{ b.name }} ({{ b.count }})
            </label>
          </section>
          <section v-if="props.mode !== 'seller' && sellers.length" class="filters__section">
            <h3>Satıcı</h3>
            <label class="filters__item">
              <input v-model="selectedSeller" type="radio" value="" />
              Tümü
            </label>
            <label v-for="s in sellers" :key="s.slug" class="filters__item">
              <input v-model="selectedSeller" type="radio" :value="s.slug" />
              {{ s.name }} ({{ s.count }})
            </label>
          </section>
          <section v-if="colors.length" class="filters__section">
            <h3>Renk</h3>
            <label class="filters__item">
              <input v-model="selectedColor" type="radio" value="" />
              Tümü
            </label>
            <label v-for="c in colors" :key="c.slug || c.name" class="filters__item">
              <input v-model="selectedColor" type="radio" :value="c.slug || c.name" />
              {{ c.name }} ({{ c.count }})
            </label>
          </section>
          <section v-if="sizes.length" class="filters__section">
            <h3>Beden</h3>
            <label class="filters__item">
              <input v-model="selectedSize" type="radio" value="" />
              Tümü
            </label>
            <label v-for="sz in sizes" :key="sz.slug || sz.name" class="filters__item">
              <input v-model="selectedSize" type="radio" :value="sz.slug || sz.name" />
              {{ sz.name }} ({{ sz.count }})
            </label>
          </section>
          <section v-if="genders.length" class="filters__section">
            <h3>Cinsiyet</h3>
            <label class="filters__item">
              <input v-model="selectedGender" type="radio" value="" />
              Tümü
            </label>
            <label v-for="g in genders" :key="g.slug || g.name" class="filters__item">
              <input v-model="selectedGender" type="radio" :value="g.slug || g.name" />
              {{ g.name }} ({{ g.count }})
            </label>
          </section>
        </div>
      </aside>

      <section>
        <div class="plp__toolbar">
          <label>
            Sırala
            <select v-model="sort">
              <option value="popular">Önerilen</option>
              <option value="price_asc">Fiyat artan</option>
              <option value="price_desc">Fiyat azalan</option>
              <option value="newest">En yeni</option>
            </select>
          </label>
        </div>
        <p v-if="loading">Yükleniyor…</p>
        <p v-else-if="!items.length" class="plp__empty">
          Bu kriterlere uygun ürün bulunamadı. Filtreleri değiştirmeyi deneyin.
        </p>
        <div v-else class="product-grid">
          <ProductCard v-for="p in items" :key="p.id" :product="p" />
        </div>
        <div class="pager">
          <button type="button" :disabled="page <= 1" @click="page -= 1">Önceki</button>
          <span>Sayfa {{ page }}</span>
          <button type="button" :disabled="items.length < 24" @click="page += 1">Sonraki</button>
        </div>
      </section>
    </div>
    </div>
  </div>
</template>

<style scoped>
.plp-page {
  padding-bottom: 8px;
}
.hub-featured {
  background: linear-gradient(180deg, #c45a4a 0%, #b84a3c 100%);
  padding: 20px 0 28px;
  margin-bottom: 8px;
}
.hub-featured :deep(.shelf__title) {
  color: #fff;
}
.hub-featured :deep(.shelf__all) {
  color: #fff;
}
.plp {
  padding: 24px 0 40px;
}
.plp-page:has(.hub) .plp {
  padding-top: 8px;
}
.plp__head h1 {
  margin: 0;
}
.plp__head p {
  margin: 4px 0 16px;
  color: var(--pz-text-muted);
}
.chip-row {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  margin-bottom: 16px;
}
.chip {
  flex: 0 0 auto;
  border: 1px solid var(--pz-border);
  background: #fff;
  border-radius: 999px;
  padding: 8px 14px;
  transition: background 0.25s ease, color 0.25s ease;
}
.plp__layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 20px;
  align-items: start;
}
.filters {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 12px;
}
.filters__toggle {
  width: 100%;
  margin-bottom: 8px;
  border: 0;
  background: var(--pz-magenta);
  color: #fff;
  padding: 8px;
  border-radius: 6px;
  font-weight: 700;
  cursor: pointer;
}
.filters__panel {
  display: grid;
  gap: 6px;
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: max-height 0.28s ease, opacity 0.28s ease;
}
.filters--open .filters__panel {
  max-height: min(80vh, 900px);
  overflow-y: auto;
  opacity: 1;
}
.filters__section h3 {
  margin: 10px 0 6px;
  font-size: 0.95rem;
}
.filters__section:first-child h3 {
  margin-top: 0;
}
.filters__price {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 6px;
  align-items: center;
}
.filters__price input {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid var(--pz-border);
  border-radius: 6px;
  font-size: 0.9rem;
}
.filters__item {
  display: flex;
  gap: 8px;
  font-size: 0.9rem;
}
.plp__toolbar {
  margin-bottom: 12px;
}
.plp__empty {
  margin: 24px 0;
  color: var(--pz-text-muted);
  text-align: center;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--pz-grid-gap);
}
@media (min-width: 1100px) {
  .product-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
.pager {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-top: 16px;
}
@media (max-width: 1000px) {
  .plp__layout {
    grid-template-columns: 1fr;
  }
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
