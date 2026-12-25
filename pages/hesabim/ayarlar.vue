<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
await navigateTo('/hesabim', { redirectCode: 301 })
</script>

<template>
  <div />
</template>
