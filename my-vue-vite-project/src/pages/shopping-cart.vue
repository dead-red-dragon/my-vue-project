<!-- pages/CartPage.vue -->
<template>
  <div class="cart-page">
    <back-button/>
    <h1>🛒 Корзина покупок</h1>
    
    <div v-if="cartStore.items.length === 0" class="empty-cart">
      <p>Корзина пуста</p>
    </div>
    
    <div v-else>
      <div class="items-list">
        <CartItemProduct
          v-for="item in cartStore.items"
          :key="item.product.id"
          :item="item"
        />
      </div>
      
      <div class="cart-footer">
        <div class="total">
          <strong>Итого: {{ formatPrice(cartStore.totalPrice) }}</strong>
        </div>
        
        <div class="buttons">
          <DxButton
            text="Очистить всё"
            @click="clearCart"
            type="danger"
          />
          <DxButton
            text="Купить"
            @click="buyProducts"
            type="default"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { DxButton } from 'devextreme-vue';
import CartItemProduct from '../components/product/cart-item-product.vue';
import { useCartStore } from '../stores/shopping-cart-store';
import { useRouter } from 'vue-router';
import backButton from '../components/back-to-product-button/back-to-product-button.vue'  

const router = useRouter();
const cartStore = useCartStore();

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB'
  }).format(price);
};

const clearCart = () => {
  cartStore.clearCart();
};

const buyProducts = () => {
    router.push('/order-product');
};
</script>

<style scoped>
.cart-page {
  width: 800px;
  margin: 20px auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.empty-cart {
  text-align: center;
  padding: 40px;
  color: #666;
}

.items-list {
  max-height: 400px;
  overflow-y: auto;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 20px;
}

.cart-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 4px;
}

.total {
  font-size: 18px;
}

.buttons {
  display: flex;
  gap: 10px;
}
</style>