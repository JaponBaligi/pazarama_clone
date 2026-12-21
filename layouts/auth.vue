<template>
  <div class="auth-layout">
    <NuxtLink class="auth-layout__logo" to="/">Pazar Clone</NuxtLink>
    <slot />
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
}
.auth-layout__logo {
  position: absolute;
  top: 20px;
  left: 20px;
  font-weight: 700;
  color: var(--pz-blue);
}
</style>
