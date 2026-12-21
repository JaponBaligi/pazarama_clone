<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest', ssr: false })
const auth = useAuthStore()
const router = useRouter()
const form = reactive({ firstName: '', lastName: '', email: '', phone: '', password: '' })
const error = ref('')
const { errors, validate } = useFormValidation()

async function submit() {
  error.value = ''
  if (!validate(form, {
    firstName: { required: true },
    lastName: { required: true },
    email: { required: true, email: true },
    phone: { required: true, phone: true },
    password: { required: true, min: 6 },
  })) return
  try {
    await auth.register(form)
    router.push('/hesabim')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Kayıt başarısız'
  }
}
usePageSeo('Kayıt | Pazar Clone', 'Yeni hesap oluştur')
</script>

<template>
  <form class="card auth" @submit.prevent="submit">
    <h1>Kayıt ol</h1>
    <p v-if="auth.demoMode" class="muted">Firebase anahtarları yok. Hesap bu tarayıcıda yerel demo deposuna yazılır.</p>
    <FormField label="Ad" :error="errors.firstName"><BaseInput v-model="form.firstName" /></FormField>
    <FormField label="Soyad" :error="errors.lastName"><BaseInput v-model="form.lastName" /></FormField>
    <FormField label="E-posta" :error="errors.email"><BaseInput v-model="form.email" type="email" /></FormField>
    <FormField label="Telefon" :error="errors.phone"><BaseInput v-model="form.phone" /></FormField>
    <FormField label="Şifre" :error="errors.password"><BaseInput v-model="form.password" type="password" /></FormField>
    <p v-if="error" class="err">{{ error }}</p>
    <BaseButton type="submit">Hesap oluştur</BaseButton>
  </form>
</template>

<style scoped>
.auth { width: min(100%, 400px); padding: 20px; display: grid; gap: 10px; }
.err { color: var(--pz-danger); }
</style>
