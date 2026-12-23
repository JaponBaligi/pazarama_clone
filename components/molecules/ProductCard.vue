<script setup lang="ts">
import type { Product } from '~/types/catalog'

const props = defineProps<{ product: Product; favorited?: boolean }>()
defineEmits<{ preview: []; favorite: []; add: [] }>()

const activeImage = ref(0)
const gallery = computed(() => props.product.images?.length ? props.product.images : [props.product.imageUrl])
const title = computed(() => {
  const brand = props.product.brand?.name
  const name = props.product.name
  if (brand && name.toLocaleLowerCase('tr-TR').startsWith(`${brand.toLocaleLowerCase('tr-TR')} `)) {
    return name.slice(brand.length).trim()
  }
  return name
})

function onMediaMove(event: MouseEvent) {
  const count = gallery.value.length
  if (count < 2) return
  const el = event.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  const x = Math.min(Math.max(event.clientX - rect.left, 0), rect.width - 0.001)
  activeImage.value = Math.min(count - 1, Math.floor((x / rect.width) * count))
}
</script>

<template>
  <article class="card">
    <NuxtLink class="card__link" :to="`/urun/${product.slug}`">
      <div class="card__media" @mousemove="onMediaMove" @mouseleave="activeImage = 0">
        <img
          v-for="(url, index) in gallery"
          :key="url"
          class="card__photo"
          :class="{ 'card__photo--on': index === activeImage }"
          :src="url"
          :alt="product.name"
          width="400"
          height="400"
        >
        <span v-if="product.isDeal" class="card__stamp">Fırsat</span>
        <div v-if="gallery.length > 1" class="card__dots" aria-hidden="true">
          <span v-for="(_, index) in gallery" :key="index" class="card__dot" :class="{ 'card__dot--on': index === activeImage }" />
        </div>
        <button
          class="card__preview"
          type="button"
          @click.prevent.stop="$emit('preview')"
        >
          Hızlı Bakış
        </button>
      </div>
      <div class="card__body">
        <p v-if="product.seller" class="card__seller">{{ product.seller.name }}</p>
        <p v-if="product.brand" class="card__brand">{{ product.brand.name }}</p>
        <h3 class="card__title">{{ title }}</h3>
        <p class="card__rating">{{ product.rating.toFixed(1) }} / 5 · {{ product.reviewCount }} değerlendirme</p>
        <div class="card__prices">
          <span v-if="product.compareAtKurus" class="card__was">{{ formatTry(product.compareAtKurus) }}</span>
          <div class="card__now-row">
            <span v-if="product.compareAtKurus" class="card__sepette">Sepette</span>
            <span class="card__now">{{ formatTry(product.priceKurus) }}</span>
          </div>
        </div>
      </div>
    </NuxtLink>
    <button
      class="card__wish"
      type="button"
      :class="{ 'card__wish--on': favorited }"
      :aria-label="favorited ? 'Favorilerden çıkar' : 'Favorilere ekle'"
      @click.prevent.stop="$emit('favorite')"
    >
      {{ favorited ? '♥' : '♡' }}
    </button>
    <button class="card__cart" type="button" @click="$emit('add')">Sepete Ekle</button>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  overflow: hidden;
  height: 100%;
  min-height: 420px;
  padding-bottom: 60px;
}
.card:hover { box-shadow: 0 6px 16px rgba(29, 30, 50, 0.08); }
.card__link { display: flex; flex-direction: column; flex: 1; color: inherit; }
.card__media {
  position: relative;
  height: 224px;
  background: #fafafa;
}
.card__photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0;
}
.card__photo--on { opacity: 1; }
.card__stamp {
  position: absolute;
  left: 8px;
  top: 8px;
  background: #ff008b;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 6px;
  border-radius: 4px;
}
.card__dots {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8px;
  display: flex;
  justify-content: center;
  gap: 4px;
}
.card__dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #c8c8d0;
}
.card__dot--on {
  width: 18px;
  background: var(--pz-pink);
}
.card__preview {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 10px;
  height: 32px;
  border: 0;
  border-radius: 6px;
  background: rgba(29, 30, 50, 0.82);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  opacity: 0;
}
.card:hover .card__preview,
.card__preview:focus-visible { opacity: 1; }
.card__wish {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
  width: 32px;
  height: 32px;
  border: 1px solid var(--pz-border);
  border-radius: 999px;
  background: #fff;
  color: #8e8f99;
  cursor: pointer;
}
.card__wish--on { color: #ff008b; border-color: #ffd0ea; }
.card__body {
  padding: 8px 10px 10px;
  display: grid;
  gap: 4px;
  flex: 1;
}
.card__seller {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  color: #0731c3;
}
.card__brand {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  color: #555665;
}
.card__title {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.6em;
}
.card__rating {
  margin: 0;
  font-size: 11px;
  color: #555665;
}
.card__prices { margin-top: auto; }
.card__was {
  color: #555665;
  text-decoration: line-through;
  font-size: 12px;
}
.card__now-row {
  display: flex;
  flex-wrap: nowrap;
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
  color: var(--pz-navy);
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
}
@media (hover: none) {
  .card__preview { opacity: 1; bottom: 46px; }
}
</style>
