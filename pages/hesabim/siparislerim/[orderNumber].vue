<script setup lang="ts">
import type { Order } from '~/types/commerce'
import { formatTry } from '~/utils/money'

definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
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
usePageSeo('Sipariş detayı | Pazar Clone', 'Sipariş kalemleri ve tutar')
</script>

<template>
  <div>
    <BaseSpinner v-if="loading" />
    <EmptyState v-else-if="loadError" title="Sipariş yüklenemedi" :text="loadError" />
    <EmptyState v-else-if="!order" title="Sipariş yok" text="Bu sipariş bulunamadı." />
    <div v-else class="card box">
      <h1>{{ order.orderNumber }}</h1>
      <p>Durum: {{ order.status }}</p>
      <p>Toplam: {{ formatTry(order.totalKurus) }}</p>
      <ul>
        <li v-for="item in order.items" :key="`${item.productId}-${item.size}`">
          {{ item.name }} · {{ item.quantity }} adet
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.box { padding: 16px; }
</style>
