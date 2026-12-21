<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest', ssr: false })
const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')
const { errors, validate } = useFormValidation()

async function submit() {
  error.value = ''
  if (!validate({ email: email.value, password: password.value }, {
    email: { required: true, email: true },
    password: { required: true, min: 6 },
  })) return
  try {
    await auth.login(email.value, password.value)
    router.push(typeof route.query.redirect === 'string' ? route.query.redirect : '/hesabim')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Giriş başarısız'
  }
}
usePageSeo('Giriş | Pazar Clone', 'Hesaba giriş')
</script>

<template>
  <form class="card auth" @submit.prevent="submit">
    <h1>Giriş yap</h1>
    <p v-if="auth.demoMode" class="muted">Firebase anahtarları yok. Bu form yerel demo hesabı kullanır.</p>
    <FormField label="E-posta" :error="errors.email"><BaseInput v-model="email" type="email" /></FormField>
    <FormField label="Şifre" :error="errors.password"><BaseInput v-model="password" type="password" /></FormField>
    <p v-if="error" class="err">{{ error }}</p>
    <BaseButton type="submit">Giriş</BaseButton>
    <NuxtLink to="/kayit">Kayıt ol</NuxtLink>
    <NuxtLink to="/sifre-sifirla">Şifremi unuttum</NuxtLink>
  </form>
</template>

<style scoped>
.auth { width: min(100%, 400px); padding: 20px; display: grid; gap: 10px; }
.err { color: var(--pz-danger); }
</style>
