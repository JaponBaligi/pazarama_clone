<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { STAMP_PLUS, STAMP_TROY } from '@/data/homeShelves'
import { resolveProductGallery } from '@/utils/galleryUrls'

const props = defineProps({
  product: { type: Object, required: true },
  /** Prefer Troy campaign stamp (live dynamic shelves) over Plus neon */
  stamp: { type: String, default: 'auto' }, // auto | troy | plus | none
  /** always = dynamic shelves; hover = Öne Çıkanlar-like titled shelves */
  cartCta: { type: String, default: 'always' }, // always | hover
})

const cart = useCartStore()
const adding = ref(false)
const added = ref(false)
let addedTimer

const gallery = ref([])
const activeImage = ref(0)
const mediaEl = ref(null)

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23f3f4f6' width='400' height='400'/%3E%3C/svg%3E"

watch(
  () => [props.product?.imageUrl, props.product?.images],
  () => {
    gallery.value = resolveProductGallery(props.product, 5)
    activeImage.value = 0
  },
  { immediate: true, deep: true }
)

const showGalleryUi = computed(() => gallery.value.length > 1)
const hoverCta = computed(() => props.cartCta === 'hover')

function onImgError(e, url) {
  const img = e?.target
  if (!img) return
  const primary = props.product.imageUrl
  if (url && url !== primary && gallery.value.length > 1) {
    const next = gallery.value.filter((u) => u !== url)
    if (next.length) {
      gallery.value = next
      if (activeImage.value >= next.length) activeImage.value = next.length - 1
      return
    }
  }
  if (img.src !== PLACEHOLDER) img.src = PLACEHOLDER
}

function stampSrc() {
  if (props.stamp === 'none') return null
  if (props.stamp === 'troy') return STAMP_TROY
  if (props.stamp === 'plus') return STAMP_PLUS
  if (props.product.isDeal || props.product.discountPercent) return STAMP_TROY
  return null
}

function onMediaMove(e) {
  // Don't swap gallery zones while the parent shelf is being dragged
  if (e.currentTarget?.closest?.('.is-dragging')) return
  const n = gallery.value.length
  if (n < 2) return
  const el = e.currentTarget || mediaEl.value
  if (!el) return
  const width = el.clientWidth || el.getBoundingClientRect().width
  if (!width) return
  const rect = el.getBoundingClientRect()
  const x = Math.min(Math.max(e.clientX - rect.left, 0), width - 0.001)
  const next = Math.min(n - 1, Math.floor((x / width) * n))
  if (next !== activeImage.value) activeImage.value = next
}

function onMediaLeave() {
  activeImage.value = 0
}

async function onAdd(e) {
  e.preventDefault()
  e.stopPropagation()
  if (!props.product.defaultVariantId || adding.value) return
  adding.value = true
  try {
    await cart.addItem(props.product.defaultVariantId, 1)
    added.value = true
    clearTimeout(addedTimer)
    addedTimer = setTimeout(() => {
      added.value = false
    }, 1800)
  } catch {
    /* keep silent on card; PDP surfaces errors */
  } finally {
    adding.value = false
  }
}
</script>

<template>
  <article class="card" :class="{ 'card--cta-hover': hoverCta }">
    <RouterLink class="card__link" :to="`/${product.slug}`" draggable="false">
      <div
        ref="mediaEl"
        class="card__media"
        :class="{ 'card__media--multi': showGalleryUi }"
        @mousemove="onMediaMove"
        @mouseleave="onMediaLeave"
        @dragstart.prevent
      >
        <img
          v-for="(url, i) in gallery"
          :key="url"
          class="card__photo"
          :class="{ 'card__photo--on': i === activeImage }"
          :src="url"
          :alt="product.name"
          loading="lazy"
          draggable="false"
          @error="onImgError($event, url)"
          @dragstart.prevent
        />
        <img
          v-if="stampSrc()"
          class="card__stamp"
          :src="stampSrc()"
          alt=""
          aria-hidden="true"
          draggable="false"
        />
        <div v-if="showGalleryUi" class="card__dots" aria-hidden="true">
          <span
            v-for="(_, i) in gallery"
            :key="i"
            class="card__dot"
            :class="{ 'card__dot--on': i === activeImage }"
          />
        </div>
      </div>
      <div class="card__body">
        <h3 class="card__title">{{ product.name }}</h3>
        <p v-if="product.socialProof" class="card__proof">{{ product.socialProof }}</p>
        <p v-else-if="product.freeShipping" class="card__ship">Ücretsiz Teslimat</p>
        <div class="card__prices">
          <span v-if="product.compareAtLabel" class="card__was">{{ product.compareAtLabel }}</span>
          <div class="card__now-row">
            <span v-if="product.compareAtLabel" class="card__sepette">Sepette</span>
            <span class="card__now">{{ product.priceLabel }}</span>
          </div>
          <p v-if="product.plusPriceLabel" class="card__plus">Plus ile {{ product.plusPriceLabel }}</p>
        </div>
      </div>
    </RouterLink>
    <button
      class="card__cart"
      type="button"
      :disabled="adding || !product.defaultVariantId"
      @click="onAdd"
    >
      {{ added ? 'Eklendi' : adding ? 'Ekleniyor…' : 'Sepete Ekle' }}
    </button>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--pz-surface);
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  overflow: hidden;
  height: 100%;
  min-height: 471px;
  min-width: 0;
  padding-bottom: 60px;
  transition:
    box-shadow 0.2s ease,
    padding-bottom 0.2s ease;
}
.card--cta-hover {
  min-height: 420px;
  padding-bottom: 12px;
}
.card--cta-hover:hover,
.card--cta-hover:focus-within {
  padding-bottom: 60px;
}
.card:hover {
  box-shadow: var(--pz-shadow);
}
.card__link {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  color: inherit;
  text-decoration: none;
}
.card__media {
  position: relative;
  height: 224px;
  flex: 0 0 224px;
  background: #fafafa;
  overflow: hidden;
}
.card__photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.28s ease;
  pointer-events: none;
}
.card__photo--on {
  opacity: 1;
  z-index: 0;
}
.card__stamp {
  position: absolute;
  left: 8px;
  top: 8px;
  z-index: 2;
  display: block;
  width: 65px;
  height: 65px;
  object-fit: contain;
  pointer-events: none;
}
.card__dots {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8px;
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  pointer-events: none;
}
.card__dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #c8c8d0;
  transition:
    width 0.22s ease,
    background-color 0.22s ease;
}
.card__dot--on {
  width: 18px;
  background: var(--pz-pink);
}
.card__body {
  padding: 8px 10px 10px;
  display: grid;
  gap: 4px;
  flex: 1;
}
.card__title {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
  color: var(--pz-text);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.6em;
}
.card__proof,
.card__ship {
  margin: 0;
  font-size: 11px;
  color: var(--pz-text-muted);
  line-height: 1.2;
}
.card__ship {
  color: var(--pz-success);
}
.card__prices {
  display: grid;
  gap: 2px;
  margin-top: auto;
  padding-top: 4px;
}
.card__was {
  color: var(--pz-text-muted);
  text-decoration: line-through;
  font-size: 12px;
}
.card__now-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
}
.card__sepette {
  font-size: 11px;
  font-weight: 600;
  color: #0731c3;
}
.card__now {
  font-size: 16px;
  font-weight: 700;
  color: var(--pz-price);
  line-height: 1.2;
}
.card__plus {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  color: var(--pz-pink);
}
.card__cart {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 10px;
  height: 50px;
  border: 0;
  border-radius: var(--pz-radius);
  background: #ff008b;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition:
    opacity 0.2s ease,
    transform 0.2s ease,
    filter 0.15s ease;
}
.card--cta-hover .card__cart {
  opacity: 0;
  transform: translateY(8px);
  pointer-events: none;
}
.card--cta-hover:hover .card__cart,
.card--cta-hover:focus-within .card__cart {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}
.card__cart:hover:not(:disabled) {
  filter: brightness(0.96);
}
.card__cart:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
.card--cta-hover .card__cart:disabled {
  opacity: 0;
}
.card--cta-hover:hover .card__cart:disabled,
.card--cta-hover:focus-within .card__cart:disabled {
  opacity: 0.65;
}
</style>
