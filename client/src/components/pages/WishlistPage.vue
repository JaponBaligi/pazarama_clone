<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import ProductCard from '@/components/molecules/ProductCard.vue'
import AccountPageLayout from '@/components/organisms/AccountPageLayout.vue'
import { api } from '@/services/api'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const items = ref([])
const loading = ref(true)

onMounted(async () => {
  loading.value = true
  try {
    await auth.fetchMe()
    if (auth.isLoggedIn) items.value = await api.get('/wishlist')
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AccountPageLayout title="Favorilerim">
    <p v-if="!auth.isLoggedIn" class="empty">
      <RouterLink to="/giris">Giriş yapın</RouterLink>
    </p>
    <p v-else-if="loading" class="empty">Favoriler yükleniyor…</p>
    <div v-else-if="!items.length" class="empty">
      <p>Favori listen boş.</p>
      <RouterLink to="/">Ürünlere göz at</RouterLink>
    </div>
    <div v-else class="grid">
      <ProductCard v-for="p in items" :key="p.id" :product="p" />
    </div>
  </AccountPageLayout>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--pz-grid-gap);
}
.empty {
  color: var(--pz-text-muted);
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 24px;
  text-align: center;
}
.empty p {
  margin: 0 0 8px;
}
@media (max-width: 1000px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
