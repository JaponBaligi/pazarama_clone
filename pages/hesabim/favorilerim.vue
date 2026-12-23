<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth', ssr: false })
await navigateTo('/hesabim/favoriler', { redirectCode: 301 })
</script>

<template>
  <div />
</template>
