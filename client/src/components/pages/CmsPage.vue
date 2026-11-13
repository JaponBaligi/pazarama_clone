<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { api } from '@/services/api'

const props = defineProps({ slug: String })
const page = ref(null)
const loading = ref(true)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  page.value = null
  try {
    page.value = await api.get(`/cms/${props.slug}`)
  } catch (e) {
    error.value = e.message || 'Sayfa yüklenemedi.'
  } finally {
    loading.value = false
  }
}

onMounted(load)
watch(() => props.slug, load)

const isStub = computed(() => /stub|yakında/i.test(String(page.value?.body || '')))
</script>

<template>
  <div class="container cms">
    <nav class="cms__crumb" aria-label="Sayfa konumu">
      <RouterLink to="/">Ana Sayfa</RouterLink>
      <span aria-hidden="true">/</span>
      <span>{{ page?.title || 'Sayfa' }}</span>
    </nav>

    <p v-if="loading" class="cms__loading">Yükleniyor…</p>
    <p v-else-if="error" class="cms__error">{{ error }}</p>
    <template v-else-if="page">
      <p v-if="page.section" class="cms__section">{{ page.section }}</p>
      <h1>{{ page.title }}</h1>
      <p v-if="isStub" class="cms__note">
        Bu sayfa bilgilendirme amaçlı bir özet metindir (ödev klonu).
      </p>
      <div class="cms__body">{{ page.body }}</div>
    </template>
  </div>
</template>

<style scoped>
.cms {
  padding: 32px 0 56px;
  max-width: 760px;
}
.cms__crumb {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-bottom: 18px;
  color: var(--pz-text-muted);
  font-size: 0.9rem;
}
.cms__crumb a {
  color: var(--pz-blue);
}
.cms__section {
  margin: 0 0 6px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--pz-magenta);
}
.cms h1 {
  margin: 0 0 12px;
  font-size: 1.75rem;
  line-height: 1.25;
}
.cms__note {
  margin: 0 0 14px;
  padding: 10px 12px;
  background: #f6f7fb;
  border-radius: 6px;
  color: var(--pz-text-muted);
  font-size: 0.9rem;
}
.cms__body {
  white-space: pre-line;
  line-height: 1.65;
  color: var(--pz-text);
  font-size: 1rem;
}
.cms__loading,
.cms__error {
  color: var(--pz-text-muted);
}
.cms__error {
  color: var(--pz-danger);
}
</style>
