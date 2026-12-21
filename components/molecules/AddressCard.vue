<script setup lang="ts">
import type { Address } from '~/types/commerce'
defineProps<{ address: Address }>()
defineEmits<{ edit: []; remove: [] }>()
</script>

<template>
  <article class="card address">
    <strong>{{ address.title }}</strong>
    <BaseBadge v-if="address.isDefault" text="Varsayılan" />
    <p>{{ address.fullName }} · {{ address.phone }}</p>
    <p class="muted">{{ address.line1 }}, {{ address.district }} / {{ address.city }}</p>
    <div class="address__actions">
      <BaseButton variant="ghost" @click="$emit('edit')">Düzenle</BaseButton>
      <BaseButton variant="danger" @click="$emit('remove')">Sil</BaseButton>
    </div>
  </article>
</template>

<style scoped>
.address { padding: 12px; display: grid; gap: 6px; }
.address p { margin: 0; }
.address__actions { display: flex; gap: 8px; }
</style>
