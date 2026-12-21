<script setup lang="ts">
import type { SuggestionResponse } from '~/types/api'

const catalog = useCatalogStore()
const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
const router = useRouter()
const route = useRoute()
const q = ref('')
const suggestions = ref<string[]>([])
const debouncedQ = useDebounce(q, 250)

watch(() => route.fullPath, () => {
  suggestions.value = []
})

if (!catalog.categories.length) {
  const api = useApi()
  catalog.categories = await api.get('/api/categories')
}

watch(debouncedQ, async (value) => {
  const term = value.trim()
  if (term.length < 2) {
    suggestions.value = []
    return
  }
  try {
    const result = await useApi().get<SuggestionResponse>(`/api/suggestions?q=${encodeURIComponent(term)}`)
    suggestions.value = result.items
  } catch {
    suggestions.value = []
  }
})

function search() {
  suggestions.value = []
  router.push({ path: '/arama', query: { q: q.value } })
}

function pick(value: string) {
  q.value = value
  search()
}
</script>

<template>
  <header class="header">
    <div class="header__top">
      <div class="container header__top-row">
        <span>Eğitim amaçlı vitrin · gerçek satış yok</span>
        <nav>
          <NuxtLink to="/kampanyalar">Kampanyalar</NuxtLink>
          <NuxtLink to="/sss">Yardım</NuxtLink>
          <NuxtLink to="/iletisim">İletişim</NuxtLink>
        </nav>
      </div>
    </div>
    <div class="container header__row">
      <BaseButton class="header__menu" variant="ghost" @click="ui.mobileMenuOpen = true">
        <BaseIcon name="menu" />
      </BaseButton>
      <NuxtLink class="logo" to="/">Pazar Clone</NuxtLink>
      <SearchBar v-model="q" :suggestions="suggestions" @submit="search" @pick="pick" />
      <div class="header__actions">
        <NuxtLink to="/hesabim/favoriler"><BaseIcon name="heart" /></NuxtLink>
        <button class="icon-btn" type="button" @click="auth.isLoggedIn ? router.push('/hesabim') : (ui.loginModalOpen = true)">
          <BaseIcon name="user" />
        </button>
        <button class="icon-btn" type="button" @click="ui.miniCartOpen = true">
          <BaseIcon name="cart" />
          <BaseBadge :text="String(cart.itemCount)" />
        </button>
      </div>
    </div>
    <nav class="container cats">
      <NuxtLink v-for="category in catalog.categories" :key="category.id" :to="`/kategori/${category.slug}`">
        {{ category.name }}
      </NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.header { background: #fff; border-bottom: 1px solid var(--pz-border); position: sticky; top: 0; z-index: 20; }
.header__top { background: var(--pz-navy); color: #fff; font-size: 0.8rem; }
.header__top-row { display: flex; justify-content: space-between; gap: 12px; padding-block: 6px; }
.header__top a { color: #fff; margin-left: 12px; }
.header__row { display: grid; grid-template-columns: auto 1fr auto; gap: 12px; align-items: center; padding-block: 12px; }
.logo { font-weight: 700; color: var(--pz-blue); white-space: nowrap; }
.header__actions { display: flex; gap: 10px; align-items: center; }
.icon-btn { border: 0; background: transparent; display: inline-flex; gap: 4px; align-items: center; cursor: pointer; }
.cats { display: flex; gap: 12px; overflow: auto; padding-bottom: 10px; }
.header__menu { display: none; }
@media (max-width: 767px) {
  .header__row { grid-template-columns: auto 1fr; }
  .header__actions { grid-column: 1 / -1; justify-content: flex-end; }
  .header__menu { display: inline-flex; }
  .cats { display: none; }
  .header__top-row span { display: none; }
}
@media (min-width: 768px) and (max-width: 1099px) {
  .header__row { grid-template-columns: auto auto 1fr auto; }
}
</style>
