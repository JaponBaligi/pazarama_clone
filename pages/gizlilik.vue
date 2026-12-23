<script setup lang="ts">
usePageSeo('Gizlilik | Pazarama', 'Gizlilik politikası')
</script>
<template>
  <div class="container card box">
    <h1>Kişisel Verilerin Korunması</h1>
    <section id="uyelik-sozlesmesi">
      <h2>Üyelik Sözleşmesi</h2>
      <p>Bu eğitim klonunda üyelik, e-posta ve şifre ile açılır. Hesap bilgileri yalnızca alışveriş akışını göstermek için tutulur.</p>
    </section>
    <section id="gizlilik-politikasi">
      <h2>Gizlilik Politikası</h2>
      <p>Demo hesap verileri Firebase üzerinde, yalnızca ilgili kullanıcının erişimine açık tutulur.</p>
    </section>
  </div>
</template>
<style scoped>
.box { padding: 20px; display: grid; gap: 16px; }
h2 { margin: 0 0 8px; font-size: 18px; }
p { margin: 0; }
</style>
