<template>
  <div class="main-layout">
    <my-header />
    
    <div class="content-wrapper">
      <my-sidebar />
      
      <main class="main-content">
        <div v-if="selectedProduct">
          <button @click="selectedProduct = null" class="back-button">
            ← Назад к списку товаров
          </button>
          <product-detail :product="selectedProduct" />
        </div>
        
        <div v-else>
          <h2>Товары</h2>
          
          <div class="products-grid">
            <card-product
              v-for="product in products"
              :key="product.id"
              :product="product"
              @click="selectProduct(product)"
            />
          </div>
        </div>
      </main>
    </div>

    <my-footer />
  </div>
</template>

<script setup lang="ts">
  import MyHeader from './header.vue'
  import MySidebar from './sidebar.vue'
  import CardProduct from './product/card-product.vue'
  import MyFooter from './footer.vue' 
  import productDetail from './product/product-detail.vue'
  import { getProducts } from '../utils/api'
  import { ref, onMounted } from 'vue'
  import type { Product } from '../Types/Product'

  const products = ref<Product[]>([])
  const selectedProduct = ref<Product | null>(null)

  onMounted(() => {
    products.value = getProducts()
  })

  const selectProduct = (product: Product) => {
    selectedProduct.value = product
  }
</script>


<style>
.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.content-wrapper {
  display: flex;
  flex: 1;
}

.main-content {
  flex: 1;
  padding: 20px;
  background: white;
}

.main-content h2 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #333;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.back-button {
  background: #94939b;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 20px;
  font-size: 14px;
}

.back-button:hover {
  background: #5a6268;
}

@media (max-width: 768px) {
  .content-wrapper {
    flex-direction: column;
  }
}
</style>