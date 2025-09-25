<template>
  <div class="cart-item">
    <img 
      :src="item.product.image" 
      :alt="item.product.title" 
      class="thumbnail" 
      @click="openProductDetail(item.product)"
    />
    
    <div class="item-info">
      <h3>{{ item.product.title }}</h3>
      <p>Цена: {{ cartStore.formatPrice(item.product.price) }}</p>
    </div>
    
    <div class="quantity-controls">
      <DxNumberBox
        v-model = "props.item.quantity"
        :min="1"
        :max="100"
        width="60px"
      />
      
      <DxButton
        icon="plus"
        :disabled="props.item.quantity >= 100"
        @click="increment"
        class="control-btn"
      />
      <DxButton
        icon="minus"
        @click="decrement"
        class="control-btn"
      />
      <DxButton
        icon="trash"
        @click="removeAll"
        class="control-btn"
        type="danger"
      />
    </div>
    
    <div class="item-total">
      {{ cartStore.formatPrice(item.product.price * item.quantity) }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { DxNumberBox, DxButton } from 'devextreme-vue';
import { useCartStore } from '../../stores/shopping-cart-store';
import { useRouter } from 'vue-router';
import type { CartItemProduct } from '../../Types/CartItemProduct';
import type { Product } from '../../Types/Product';

const props = defineProps<{item: CartItemProduct}>();
const cartStore = useCartStore();

const router = useRouter();
const increment = () => {
  cartStore.incrementQuantity(props.item.product.id);
};

const decrement = () => {
  cartStore.decrementQuantity(props.item.product.id);
};

const removeAll = () => {
  cartStore.removeItem(props.item.product.id);
};

  const openProductDetail = (product: Product) => {
    router.push({name: 'product-detail', params: {productId: product.id}});
  }

</script>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #ddd;
  gap: 15px;
}

.cart-item img {
  cursor: pointer;
}

.thumbnail {
  width: 60px;
  height: 60px;
  object-fit: cover;
}

.item-info {
  flex: 1;
}

.item-info h3 {
  margin: 0;
  font-size: 16px;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 5px;
}

.control-btn {
  min-width: 30px;
}

.item-total {
  font-weight: bold;
  min-width: 80px;
  text-align: right;
}
</style>