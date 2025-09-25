<template>
  <div class="order-form-page">
    <back-to-cart-button/>
    <order-form @send-order="sendOrder"/>
  </div>
</template>

<script setup lang="ts">
  import orderForm from '../components/order-form/order-form.vue'
  import BackToCartButton from '../components/back-to-cart-button/back-to-cart-button.vue'
  import { useRouter } from 'vue-router';
  import { useCartStore } from '../stores/shopping-cart-store'
  import type { Order } from '../Types/Order';

  const router = useRouter();

  const cartStore = useCartStore();

  const sendOrder = async (order:Order) => { 
    await cartStore.sendOrder(order);
    cartStore.clearCart();
    router.push('/');
  }

</script>

<style>
.order-form-page {
  flex: 1;
  padding: 20px;
  background: white;
}

.order-form-page h2 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #333;
}

</style>