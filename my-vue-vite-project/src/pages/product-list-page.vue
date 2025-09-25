<template>
  <div class="products-list">
    <search-bar/>

    <div class="title-products">
        <h2>Товары</h2>
    </div>
    
    <div class="products-grid">
      <card-product
          v-for="product in productStore.filtredProducts"
          :key="product.id"
          :product="product"
          @product-click="selectProduct(product)"
          @buy-click="onClickBuy(product)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  import CardProduct from '../components/product/mini-product.vue'
  import { onMounted } from 'vue'
  import SearchBar from '../components/search-bar/search-bar.vue' 
  import { useRouter } from 'vue-router';
  import { useProductStore } from '../stores/product-store'
  import type { Product } from '../Types/Product';
  import { useCartStore } from '../stores/shopping-cart-store';

  const router = useRouter();

  const productStore = useProductStore();
  
  onMounted(async () => {
    if (productStore.products.length===0)
      await productStore.loadAllProducts();
  })

  const selectProduct = (product: Product) => {
    router.push({name: 'product-detail', params: {productId: product.id}});
  }

  const cartStore = useCartStore();

  const onClickBuy = (product:Product) => {
     cartStore.addItem(product);
  }

</script>

<style>
.products-list {
  flex: 1;
  padding: 20px;
  background: white;
}

.products-list h2 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #333;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}


@media (max-width: 768px) {
  .content-wrapper {
    flex-direction: column;
  }
}

.title-products {
    display: flex;
    gap: 40px;
    width: 100%;
    margin-top: 30px;
}
</style>