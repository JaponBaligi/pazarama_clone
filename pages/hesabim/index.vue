<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
const auth = useAuthStore()
const form = reactive({ firstName: '', lastName: '', phone: '' })
const message = ref('')
const error = ref('')
const { errors, validate } = useFormValidation()

onMounted(() => {
  form.firstName = auth.profile?.firstName || ''
  form.lastName = auth.profile?.lastName || ''
  form.phone = auth.profile?.phone || ''
})

async function save() {
  message.value = ''
  error.value = ''
  if (!validate(form, {
    firstName: { required: true },
    lastName: { required: true },
    phone: { required: true, phone: true },
  })) return
  try {
    await auth.updateProfile(form)
    message.value = 'Profil güncellendi.'
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Profil kaydedilemedi.'
  }
}
usePageSeo('Profilim | Pazar Clone', 'Hesap bilgileri')
</script>

<template>
  <form class="card box" @submit.prevent="save">
    <h1>Profilim</h1>
    <p class="muted">{{ auth.profile?.email }}</p>
    <FormField label="Ad" :error="errors.firstName"><BaseInput v-model="form.firstName" /></FormField>
    <FormField label="Soyad" :error="errors.lastName"><BaseInput v-model="form.lastName" /></FormField>
    <FormField label="Telefon" :error="errors.phone"><BaseInput v-model="form.phone" /></FormField>
    <p v-if="message">{{ message }}</p>
    <p v-if="error" class="err">{{ error }}</p>
    <BaseButton type="submit">Kaydet</BaseButton>
    <BaseButton variant="ghost" type="button" @click="auth.logout()">Çıkış</BaseButton>
  </form>
</template>

<style scoped>
.box { padding: 16px; display: grid; gap: 10px; }
.err { color: var(--pz-danger); }
</style>
