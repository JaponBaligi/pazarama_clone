<template>
  <footer class="cart-footer">
    <div class="cart-footer__help">
      <div class="container">
        <p>Soru, öneri ve şikayetiniz için</p>
        <div class="cart-footer__actions">
          <NuxtLink class="cart-footer__help-btn" to="/sss">Yardım Merkezi</NuxtLink>
          <span>veya</span>
          <NuxtLink class="cart-footer__asistan" to="/sss" title="Pazarama Dijital Asistan">
            <img src="/images/digital-assistant.svg" alt="Pazarama Dijital Asistan" width="160" height="44">
          </NuxtLink>
        </div>
      </div>
    </div>
    <div class="cart-footer__legal">
      <div class="cart-footer__legal-inner">
        <p class="cart-footer__links">
          <NuxtLink to="/">Pazarama</NuxtLink>
          <NuxtLink to="/satis-yapin">Satıcı Olmak İstiyorum</NuxtLink>
          <NuxtLink to="/iletisim">Bize Ulaşın</NuxtLink>
        </p>
        <p class="cart-footer__orders"><NuxtLink to="/hesabim/siparislerim">Siparişlerim</NuxtLink></p>
        <div class="cart-footer__bottom">
          <p class="cart-footer__copy">© Pazarama. Eğitim amaçlı ön yüz. Gerçek satış yapılmaz.</p>
          <p class="cart-footer__policies">
            <NuxtLink to="/gizlilik#uyelik-sozlesmesi">Üyelik Sözleşmesi</NuxtLink>
            <span>|</span>
            <NuxtLink to="/gizlilik#gizlilik-politikasi">Gizlilik Politikası</NuxtLink>
            <span>|</span>
            <NuxtLink to="/cerez-politikasi">Çerez Politikası</NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.cart-footer { margin-top: 0; }
.cart-footer__help {
  background: #fff;
  border-top: 1px solid #e3e3e5;
  padding: 20px 0;
}
.cart-footer__help p {
  margin: 0 0 20px;
  color: #1d1e32;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  text-align: center;
}
.cart-footer__actions {
  display: flex;
  align-items: center;
  justify-content: center;
}
.cart-footer__help-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  padding: 0 36px;
  border: 1px solid #1d1e32;
  border-radius: 6px;
  color: #1d1e32;
  font-size: 16px;
  font-weight: 600;
}
.cart-footer__actions span {
  padding: 0 40px;
  color: #555665;
  font-size: 14px;
  line-height: 20px;
}
.cart-footer__asistan {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 166px;
  height: 48px;
  border: 1px solid #0137f3;
  border-radius: 4px;
  background: #dfe5fd;
}
.cart-footer__asistan img {
  display: block;
  width: 160px;
  height: 44px;
}
.cart-footer__legal {
  border-top: 2px solid #f472b6;
  padding: 48px 0 20px;
}
.cart-footer__legal-inner {
  width: min(100%, 896px);
  margin-inline: auto;
  padding-inline: 25px;
  box-sizing: border-box;
}
.cart-footer__links,
.cart-footer__orders,
.cart-footer__policies {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  margin: 0;
  font-size: 14px;
  line-height: 18px;
}
.cart-footer__links { margin-bottom: 16px; }
.cart-footer__links a,
.cart-footer__orders a {
  padding: 0 10px;
  color: #0137f3;
  border-left: 1px solid #555665;
}
.cart-footer__links a:first-child,
.cart-footer__orders a { border-left: 0; }
.cart-footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 28px;
  padding-top: 20px;
}
.cart-footer__copy,
.cart-footer__policies {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
}
.cart-footer__copy { color: #8a8a94; }
.cart-footer__policies { color: #0137f3; gap: 4px; }
.cart-footer__policies a { color: #0137f3; }
@media (max-width: 767px) {
  .cart-footer__legal-inner { padding-inline: 16px; }
  .cart-footer__bottom {
    flex-direction: column;
    text-align: center;
  }
}
</style>
