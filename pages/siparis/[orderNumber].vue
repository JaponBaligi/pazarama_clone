<script setup lang="ts">
import type { Order } from '~/types/commerce'
import { formatTry } from '~/utils/money'

definePageMeta({ middleware: 'auth', ssr: false })
const route = useRoute()
const order = ref<Order | null>(null)
const loading = ref(true)
const loadError = ref('')

onMounted(async () => {
  const auth = useAuthStore()
  try {
    if (auth.profile) order.value = await useUserData().getOrder(auth.profile.uid, String(route.params.orderNumber))
  } catch (err) {
    loadError.value = err instanceof Error ? err.message : 'Sipariş yüklenemedi.'
  } finally {
    loading.value = false
  }
})

usePageSeo('Sipariş onayı | Pazar Clone', 'Sipariş özeti')
</script>

<template>
  <div class="container">
    <BaseSpinner v-if="loading" />
    <EmptyState v-else-if="loadError" title="Sipariş yüklenemedi" :text="loadError" />
    <EmptyState v-else-if="!order" title="Sipariş bulunamadı" text="Bu sipariş hesabınızda yok." />
    <div v-else class="card box">
      <h1>Sipariş alındı</h1>
      <p>No: {{ order.orderNumber }}</p>
      <p>Toplam: {{ formatTry(order.totalKurus) }}</p>
      <ul>
        <li v-for="item in order.items" :key="`${item.productId}-${item.size}`">
          {{ item.name }} · {{ item.quantity }} adet
        </li>
      </ul>
      <NuxtLink to="/hesabim/siparislerim">Siparişlerim</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.box { padding: 20px; display: grid; gap: 8px; }
</style>
