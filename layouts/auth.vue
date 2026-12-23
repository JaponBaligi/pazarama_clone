<template>
  <div class="auth-layout">
    <NuxtLink class="auth-layout__logo" to="/" aria-label="Pazarama ana sayfa">
      <img src="/images/logo.svg" alt="Pazarama" width="190" height="29" />
    </NuxtLink>
    <slot />
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 72px 24px 24px;
  background: #f7f7f9;
}
.auth-layout__logo {
  position: absolute;
  top: 20px;
  left: 24px;
  display: block;
}
.auth-layout__logo img {
  display: block;
  width: 190px;
  height: 29px;
}
</style>
