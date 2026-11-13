<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseInput from '@/components/atoms/BaseInput.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const email = ref('demo@pazarama.local')
const password = ref('demo1234')
const error = ref('')

async function submit() {
  error.value = ''
  try {
    await auth.login(email.value, password.value)
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/hesabim'
    router.push(redirect || '/hesabim')
  } catch (e) {
    error.value = e.message
  }
}
</script>

<template>
  <div class="container auth">
    <div class="auth__card">
      <h1>Giriş Yap</h1>
      <p class="auth__hint">Demo: demo@pazarama.local / demo1234</p>
      <form @submit.prevent="submit">
        <label class="auth__field">
          <span>E-posta</span>
          <BaseInput v-model="email" type="email" placeholder="E-posta" />
        </label>
        <label class="auth__field">
          <span>Şifre</span>
          <BaseInput v-model="password" type="password" placeholder="Şifre" />
        </label>
        <p v-if="error" class="err">{{ error }}</p>
        <BaseButton type="submit">Giriş</BaseButton>
      </form>
      <p class="auth__alt">Hesabın yok mu? <RouterLink to="/kayit">Hesap oluştur</RouterLink></p>
    </div>
  </div>
</template>

<style scoped>
.auth {
  max-width: 440px;
  padding: 40px 0 56px;
}
.auth__card {
  background: #fff;
  border: 1px solid var(--pz-border);
  border-radius: var(--pz-radius);
  padding: 24px;
  box-shadow: var(--pz-shadow);
}
.auth__card h1 {
  margin: 0 0 6px;
}
.auth__hint {
  margin: 0 0 16px;
  color: var(--pz-text-muted);
  font-size: 0.85rem;
}
form {
  display: grid;
  gap: 12px;
}
.auth__field {
  display: grid;
  gap: 4px;
  font-size: 0.85rem;
  color: var(--pz-text-muted);
}
.auth__alt {
  margin: 16px 0 0;
  font-size: 0.95rem;
}
.err {
  color: var(--pz-danger);
  margin: 0;
}
</style>
