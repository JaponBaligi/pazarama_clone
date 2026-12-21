<script setup lang="ts">
import type { Order } from '~/types/commerce'
import { formatTry } from '~/utils/money'

definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
const orders = ref<Order[]>([])
const loading = ref(true)
const loadError = ref('')

onMounted(async () => {
  const auth = useAuthStore()
  try {
    if (auth.profile) orders.value = await useUserData().listOrders(auth.profile.uid)
  } catch (err) {
    loadError.value = err instanceof Error ? err.message : 'Siparişler yüklenemedi.'
  } finally {
    loading.value = false
  }
})
usePageSeo('Siparişlerim | Pazar Clone', 'Hesap sipariş listesi')
</script>

<template>
  <div>
    <h1 class="page-title">Siparişlerim</h1>
    <BaseSpinner v-if="loading" />
    <EmptyState v-else-if="loadError" title="Siparişler yüklenemedi" :text="loadError" />
    <EmptyState v-else-if="!orders.length" title="Sipariş yok" text="Henüz sipariş vermediniz." />
    <NuxtLink v-for="order in orders" :key="order.id" class="card row" :to="`/hesabim/siparislerim/${order.orderNumber}`">
      <strong>{{ order.orderNumber }}</strong>
      <span>{{ formatTry(order.totalKurus) }}</span>
    </NuxtLink>
  </div>
</template>

<style scoped>
.row { display: flex; justify-content: space-between; padding: 12px; margin-bottom: 8px; }
</style>
