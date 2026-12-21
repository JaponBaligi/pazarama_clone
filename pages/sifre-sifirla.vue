<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest', ssr: false })
const auth = useAuthStore()
const email = ref('')
const message = ref('')
const error = ref('')
const { errors, validate } = useFormValidation()

async function submit() {
  message.value = ''
  error.value = ''
  if (!validate({ email: email.value }, { email: { required: true, email: true } })) return
  try {
    await auth.resetPassword(email.value)
    message.value = auth.demoMode
      ? 'Demo modunda e-posta gönderilmez. Kayıtlı şifreyle giriş yapabilirsiniz.'
      : 'Sıfırlama bağlantısı gönderildi.'
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'İşlem başarısız'
  }
}
usePageSeo('Şifre sıfırla | Pazar Clone', 'Şifre sıfırlama')
</script>

<template>
  <form class="card auth" @submit.prevent="submit">
    <h1>Şifre sıfırla</h1>
    <FormField label="E-posta" :error="errors.email"><BaseInput v-model="email" type="email" /></FormField>
    <p v-if="message">{{ message }}</p>
    <p v-if="error" class="err">{{ error }}</p>
    <BaseButton type="submit">Gönder</BaseButton>
  </form>
</template>


<style scoped>
.auth { width: min(100%, 400px); padding: 20px; display: grid; gap: 10px; }
.err { color: var(--pz-danger); }
</style>
