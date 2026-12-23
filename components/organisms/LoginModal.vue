<script setup lang="ts">
const ui = useUiStore()
const auth = useAuthStore()
const email = ref('')
const password = ref('')
const error = ref('')
const { errors, validate } = useFormValidation()

async function submit() {
  error.value = ''
  if (!validate({ email: email.value, password: password.value }, { email: { required: true, email: true }, password: { required: true, min: 6 } })) return
  try {
    await auth.login(email.value, password.value)
    ui.loginModalOpen = false
    ui.toast('Giriş yapıldı.', 'success')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Giriş başarısız'
  }
}
</script>

<template>
  <div v-if="ui.loginModalOpen" class="overlay" @click.self="ui.loginModalOpen = false">
    <form class="card modal" @submit.prevent="submit">
      <h2>Giriş yap</h2>
      <FormField label="E-posta" :error="errors.email">
        <BaseInput v-model="email" type="email" />
      </FormField>
      <FormField label="Şifre" :error="errors.password">
        <BaseInput v-model="password" type="password" />
      </FormField>
      <p v-if="error" class="err">{{ error }}</p>
      <BaseButton type="submit">Giriş</BaseButton>
      <NuxtLink to="/kayit" @click="ui.loginModalOpen = false">Hesap oluştur</NuxtLink>
    </form>
  </div>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; background: rgba(0,0,0,.35); z-index: 70; display: grid; place-items: center; }
.modal { width: min(100% - 24px, 400px); padding: 20px; display: grid; gap: 12px; }
.err { color: var(--pz-danger); }
</style>
