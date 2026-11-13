<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  logoImg: { type: String, default: null },
  bannerImg: { type: String, default: null },
  rating: { type: String, default: '9.7' },
  badge: { type: String, default: null },
  productCount: { type: Number, default: 0 },
  mode: { type: String, default: 'seller' },
  initialQuery: { type: String, default: '' },
})

const emit = defineEmits(['search'])

const storeQ = ref(props.initialQuery || '')
watch(
  () => props.initialQuery,
  (v) => {
    storeQ.value = v || ''
  }
)

const bannerStyle = computed(() => {
  if (props.bannerImg) {
    return { backgroundImage: `url(${props.bannerImg})` }
  }
  return {}
})

function submitSearch() {
  emit('search', String(storeQ.value || '').trim())
}
</script>

<template>
  <section class="hub" :class="{ 'hub--brand': mode === 'brand' }">
    <div class="hub__banner" :class="{ 'hub__banner--fallback': !bannerImg }" :style="bannerStyle" />
    <div class="container hub__row">
      <div class="hub__card">
        <div class="hub__logo-wrap">
          <img v-if="logoImg" class="hub__logo" :src="logoImg" :alt="name" />
          <span v-else class="hub__logo hub__logo--letter">{{ name.slice(0, 1) }}</span>
        </div>
        <div class="hub__meta">
          <div class="hub__title-row">
            <h1 class="hub__name">{{ name }}</h1>
            <span class="hub__check" aria-hidden="true">✓</span>
            <span v-if="rating" class="hub__rating">{{ rating }}</span>
          </div>
          <div class="hub__actions">
            <button type="button" class="hub__follow">Takip Et</button>
            <span class="hub__count">{{ productCount }} ürün</span>
          </div>
          <div class="hub__badges">
            <button type="button" class="hub__linkish">Mağaza Bilgileri</button>
            <span v-if="badge" class="hub__badge">{{ badge }}</span>
          </div>
        </div>
      </div>
      <form class="hub__search" @submit.prevent="submitSearch">
        <input
          v-model="storeQ"
          type="search"
          :placeholder="mode === 'brand' ? 'Markada Ara' : 'Mağazada Ara'"
          aria-label="Mağazada Ara"
        />
        <button type="submit" aria-label="Ara">⌕</button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.hub {
  margin-bottom: 8px;
}
.hub__banner {
  height: 120px;
  background-color: #f6a07a;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
.hub__banner--fallback {
  background-image: linear-gradient(105deg, #f6a07a 0%, #f219af 55%, #7b5cff 100%);
}
.hub__row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-top: -48px;
  position: relative;
  z-index: 1;
  padding-bottom: 12px;
}
.hub__card {
  display: flex;
  gap: 14px;
  align-items: center;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: 10px;
  padding: 12px 16px;
  box-shadow: var(--pz-shadow);
  min-width: min(100%, 420px);
}
.hub__logo-wrap {
  flex: 0 0 auto;
}
.hub__logo {
  width: 72px;
  height: 72px;
  object-fit: contain;
  border-radius: 8px;
  background: #fff;
  display: block;
}
.hub__logo--letter {
  display: grid;
  place-items: center;
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--pz-magenta);
  border: 1px solid var(--pz-border);
}
.hub__meta {
  min-width: 0;
}
.hub__title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.hub__name {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
}
.hub__check {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--pz-blue);
  color: #fff;
  font-size: 0.7rem;
  display: grid;
  place-items: center;
}
.hub__rating {
  background: #e8f5e9;
  color: var(--pz-success);
  font-weight: 700;
  font-size: 0.85rem;
  padding: 2px 8px;
  border-radius: 4px;
}
.hub__actions {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
}
.hub__follow {
  border: 0;
  background: var(--pz-magenta);
  color: #fff;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
}
.hub__count {
  color: var(--pz-text-muted);
  font-size: 0.9rem;
}
.hub__badges {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
  font-size: 0.85rem;
}
.hub__linkish {
  border: 0;
  background: none;
  color: var(--pz-blue);
  padding: 0;
  cursor: pointer;
  text-decoration: underline;
}
.hub__badge {
  color: var(--pz-success);
  font-weight: 600;
}
.hub__search {
  display: flex;
  align-items: center;
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: 8px;
  padding: 4px 4px 4px 12px;
  min-width: 260px;
  margin-bottom: 8px;
  box-shadow: var(--pz-shadow);
}
.hub__search input {
  flex: 1;
  border: 0;
  outline: none;
  font: inherit;
  padding: 8px 0;
  background: transparent;
}
.hub__search button {
  border: 0;
  background: transparent;
  color: var(--pz-text-muted);
  font-size: 1.2rem;
  padding: 6px 10px;
  cursor: pointer;
}
@media (max-width: 800px) {
  .hub__banner {
    height: 88px;
  }
  .hub__row {
    flex-direction: column;
    align-items: stretch;
    margin-top: -36px;
  }
  .hub__card {
    min-width: 0;
  }
  .hub__search {
    min-width: 0;
    width: 100%;
  }
}
</style>
