<script setup lang="ts">
import type { Address } from '~/types/commerce'

definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
const ui = useUiStore()
const addresses = ref<Address[]>([])
const loading = ref(true)
const loadError = ref('')

async function load() {
  loading.value = true
  loadError.value = ''
  const auth = useAuthStore()
  try {
    addresses.value = auth.profile ? await useUserData().loadAddresses(auth.profile.uid) : []
  } catch (err) {
    loadError.value = err instanceof Error ? err.message : 'Adresler yüklenemedi.'
  } finally {
    loading.value = false
  }
}

function openCreate() {
  ui.editingAddressId = null
  ui.addressModalOpen = true
}

function openEdit(id: string) {
  ui.editingAddressId = id
  ui.addressModalOpen = true
}

async function remove(id: string) {
  const auth = useAuthStore()
  if (!auth.profile) return
  const next = addresses.value.filter((item) => item.id !== id)
  await useUserData().saveAddresses(auth.profile.uid, next)
  await load()
}

watch(() => ui.addressModalOpen, (open, wasOpen) => {
  if (wasOpen && !open) load()
})

onMounted(load)
usePageSeo('Adreslerim | Pazar Clone', 'Kayıtlı teslimat adresleri')
</script>

<template>
  <div>
    <div class="head">
      <h1 class="page-title">Adreslerim</h1>
      <BaseButton @click="openCreate">Adres ekle</BaseButton>
    </div>
    <BaseSpinner v-if="loading" />
    <EmptyState v-else-if="loadError" title="Adresler yüklenemedi" :text="loadError" />
    <EmptyState v-else-if="!addresses.length" title="Adres yok" text="Teslimat için bir adres ekleyin." />
    <div v-else class="list">
      <AddressCard
        v-for="address in addresses"
        :key="address.id"
        :address="address"
        @edit="openEdit(address.id)"
        @remove="remove(address.id)"
      />
    </div>
  </div>
</template>

<style scoped>
.head { display: flex; justify-content: space-between; align-items: center; }
.list { display: grid; gap: 10px; }
</style>
