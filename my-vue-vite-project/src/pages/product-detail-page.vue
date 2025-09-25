<template>
  <div class="product-detail-page">
    <back-to-all-products-button/>
    <product-detail :product="product" >
      <template #button-bar>
        <DxButton 
          class="buy-button" 
          :disabled="product.id == -1"
          :focusStateEnabled="false" 
          @click="onClickBuy">
            Добавить в корзину
        </DxButton>
        <DxButton 
          v-if="isAlreadyInCart"
          class="cart-button" 
          @click="onClickToCart">
            Перейти в корзину
        </DxButton>
      </template>
    </product-detail>
  </div>
</template>

<script setup lang="ts">
  import productDetail from '../components/product/product-detail.vue'
  import BackToAllProductsButton from '../components/back-to-product-button/back-to-product-button.vue'
  import { onMounted, ref } from 'vue';
  import { useProductStore } from '../stores/product-store';
  import { useCartStore } from '../stores/shopping-cart-store';
  import { DxButton } from 'devextreme-vue';
  import { useRouter } from 'vue-router';

  const router = useRouter();
  const cartStore = useCartStore();
  const props = defineProps<{ productId: string }>();

  const isAlreadyInCart = ref(false);
  const productStore = useProductStore();
  const product = ref(productStore.getEmptyProduct());

  onMounted(async () => {
    product.value = await productStore.loadProductById(Number(props.productId));
    isAlreadyInCart.value = cartStore.items.some(s=>s.product.id == product.value.id)
  });

  const onClickBuy = () =>{
     cartStore.addItem(product.value);
     isAlreadyInCart.value = true;
  }

  const onClickToCart = () =>{
     router.push('/shopping-cart');
  }
  
</script>

<style scoped>
.product-detail-page {
  flex: 1;
  padding: 20px;
  background: white;
}

.product-detail-page h2 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #333;
}

.buy-button { 
  background: #4caf50;
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 18px;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.buy-button:hover {
  background: #45a049;
}

.cart-button { 
  background: #f99442;
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 18px;
  font-weight: 600; 
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.cart-button:hover {
  background: #d26c2d;
}
</style>