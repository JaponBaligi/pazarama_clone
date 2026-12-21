<script setup lang="ts">
import type { Address } from '~/types/commerce'

const ui = useUiStore()
const auth = useAuthStore()
const form = reactive({
  title: 'Ev',
  fullName: '',
  phone: '',
  city: 'İstanbul',
  district: '',
  line1: '',
})
const { errors, validate } = useFormValidation()
const emit = defineEmits<{ saved: [] }>()

watch(() => ui.addressModalOpen, async (open) => {
  if (!open || !auth.profile) return
  const items = await useUserData().loadAddresses(auth.profile.uid)
  const current = items.find((item) => item.id === ui.editingAddressId)
  form.title = current?.title || 'Ev'
  form.fullName = current?.fullName || ''
  form.phone = current?.phone || ''
  form.city = current?.city || 'İstanbul'
  form.district = current?.district || ''
  form.line1 = current?.line1 || ''
})

async function submit() {
  if (!validate(form, {
    fullName: { required: true },
    phone: { required: true, phone: true },
    city: { required: true },
    district: { required: true },
    line1: { required: true },
  })) return
  if (!auth.profile) {
    ui.toast('Adres kaydı için giriş gerekli.', 'error')
    return
  }
  const data = useUserData()
  const current = await data.loadAddresses(auth.profile.uid)
  const next: Address = {
    id: ui.editingAddressId || `${Date.now()}`,
    title: form.title,
    fullName: form.fullName,
    phone: form.phone,
    city: form.city,
    district: form.district,
    line1: form.line1,
    isDefault: current.find((item) => item.id === ui.editingAddressId)?.isDefault || current.length === 0,
  }
  const items = ui.editingAddressId
    ? current.map((item) => (item.id === ui.editingAddressId ? next : item))
    : [...current, next]
  await data.saveAddresses(auth.profile.uid, items)
  ui.addressModalOpen = false
  ui.editingAddressId = null
  ui.toast('Adres kaydedildi.', 'success')
  emit('saved')
}
</script>

<template>
  <div v-if="ui.addressModalOpen" class="overlay" @click.self="ui.addressModalOpen = false">
    <form class="card modal" @submit.prevent="submit">
      <h2>{{ ui.editingAddressId ? 'Adres düzenle' : 'Adres ekle' }}</h2>
      <FormField label="Başlık"><BaseInput v-model="form.title" /></FormField>
      <FormField label="Ad soyad" :error="errors.fullName"><BaseInput v-model="form.fullName" /></FormField>
      <FormField label="Telefon" :error="errors.phone"><BaseInput v-model="form.phone" /></FormField>
      <FormField label="İl" :error="errors.city"><BaseInput v-model="form.city" /></FormField>
      <FormField label="İlçe" :error="errors.district"><BaseInput v-model="form.district" /></FormField>
      <FormField label="Adres" :error="errors.line1"><BaseTextarea v-model="form.line1" /></FormField>
      <BaseButton type="submit">Kaydet</BaseButton>
    </form>
  </div>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; background: rgba(0,0,0,.35); z-index: 50; display: grid; place-items: center; }
.modal { width: min(100% - 24px, 440px); padding: 16px; display: grid; gap: 10px; }
</style>
