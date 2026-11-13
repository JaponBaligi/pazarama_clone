<script setup>
import { ref, watch, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import ProductCard from '@/components/molecules/ProductCard.vue'
import { api } from '@/services/api'
import { homeFeaturedCategories } from '@/data/homeShelves'

const active = ref(homeFeaturedCategories[0]?.slug || 'elektronik')
const items = ref([])
const loading = ref(false)
const tabsEl = ref(null)

async function load(slug) {
  loading.value = true
  try {
    const data = await api.get(`/catalog/products?category=${encodeURIComponent(slug)}&pageSize=10`)
    items.value = data.items || []
  } catch {
    items.value = []
  } finally {
    loading.value = false
  }
}

function select(cat) {
  active.value = cat.slug
}

function scrollTabs(dir) {
  tabsEl.value?.scrollBy({ left: dir * 220, behavior: 'smooth' })
}

onMounted(() => load(active.value))
watch(active, (slug) => load(slug))
</script>

<template>
  <section class="feat">
    <div class="feat__head">
      <h2 class="feat__title">Öne Çıkan Kategoriler</h2>
    </div>

    <div class="feat__tabs-wrap">
      <div ref="tabsEl" class="feat__tabs">
        <button
          v-for="cat in homeFeaturedCategories"
          :key="cat.slug"
          type="button"
          class="feat__tab"
          :class="{ 'feat__tab--active': active === cat.slug }"
          @click="select(cat)"
        >
          {{ cat.label }}
        </button>
      </div>
      <button class="feat__tabs-next" type="button" aria-label="Sonraki kategoriler" @click="scrollTabs(1)">
        ›
      </button>
    </div>

    <div class="feat__grid">
      <p v-if="loading && !items.length" class="feat__empty">Yükleniyor…</p>
      <ProductCard v-for="p in items" :key="p.id" :product="p" />
    </div>

    <div class="feat__foot">
      <RouterLink
        class="feat__all"
        :to="homeFeaturedCategories.find((c) => c.slug === active)?.to || '/'"
      >
        Tümü ›
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.feat {
  padding-block: 12px 24px;
}
.feat__head {
  margin-bottom: 14px;
}
.feat__title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
}
.feat__tabs-wrap {
  position: relative;
  margin-bottom: 16px;
}
.feat__tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
  padding-right: 40px;
}
.feat__tabs::-webkit-scrollbar {
  display: none;
}
.feat__tab {
  flex: 0 0 auto;
  height: 48px;
  padding: 0 12px;
  border: 1px solid #e4e4e8;
  border-radius: 6px;
  background: #fff;
  color: #4a4a53;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.feat__tab--active {
  background: var(--pz-pink);
  border-color: var(--pz-pink);
  color: #fff;
}
.feat__tabs-next {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14);
  color: #6b6b76;
  font-size: 22px;
  cursor: pointer;
}
.feat__grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--pz-grid-gap);
}
.feat__empty {
  grid-column: 1 / -1;
  color: var(--pz-text-muted);
}
.feat__foot {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}
.feat__all {
  color: #0731c3;
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
}
@media (max-width: 1100px) {
  .feat__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 700px) {
  .feat__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
