<template>
    <div class="main-content">
        <div v-if="selectedProduct">
            <button @click="CancelSelectProduct" class="back-button">
            ← Назад к списку товаров
            </button>
            <order-page v-if = 'isOrderProduct' :product="selectedProduct" @sendOrder="SendOrder" />
            <product-detail v-else :product="selectedProduct" @buy-product="isOrderProduct = true"/>
        </div>

        <div v-else>
            <create-product-form v-if = 'createProductView' @submit="onAddProduct" @cancel="createProductView=false"/>
            <div v-else>
                <search
                    :minPrice="minPrice" 
                    :maxPrice="maxPrice" 
                    @change-search="onSearch"
                />

                <div class="title-products">
                    <h2>Товары</h2>
                    
                    <DxButton 
                        class="create-button"
                        text="Создать продукт"
                        type="success"
                        width="200px"
                        stylingMode="contained"
                        @click="createProductView = true"
                    />
                </div>
                
                <div class="products-grid">
                <card-product
                    v-for="product in filtredProducts"
                    :key="product.id"
                    :product="product"
                    @click="selectProduct(product)"
                />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import CardProduct from '../components/product/mini-product.vue'
  import productDetail from '../components/product/product-detail.vue'
  import { getAllProducts } from '../utils/api'
  import { ref, onMounted } from 'vue'
  import type { Product } from '../Types/Product'
  import OrderPage from './order-form-page.vue' 
  import Search from '../components/search-bar/search-bar.vue' 
  import type { FilterObject } from '../Types/SearchObject'
  import { DxButton } from 'devextreme-vue'
  import createProductForm from './create-product-page.vue'
  
  
  const products = ref<Product[]>([])
  const filtredProducts = ref<Product[]>([])

  const selectedProduct = ref<Product | null>(null)
  const isOrderProduct = ref(false);
  const minPrice = ref(0);
  const maxPrice = ref(0);
  const createProductView = ref(false);

  onMounted(async () => {
    products.value = await getAllProducts();
    filtredProducts.value = products.value;
    maxPrice.value = products.value.reduce((max, cur) => (max < cur.price ? cur.price : max), 0);
    minPrice.value = products.value.reduce((min, cur) => (min > cur.price ? cur.price : min), maxPrice.value);
  })

  const selectProduct = (product: Product) => {
    selectedProduct.value = product
  }

  const CancelSelectProduct = ()=> {
    isOrderProduct.value = false;
    selectedProduct.value = null;
    filtredProducts.value = products.value;
  }

  const SendOrder = (rez:boolean) => {
    if(rez) {
      isOrderProduct.value = false;
      selectedProduct.value = null;
      filtredProducts.value = products.value;
    }
    else isOrderProduct.value = false;
  }

  const onSearch = (e:FilterObject)=>{
    filtredProducts.value = products.value.filter(s=>s.title.toLowerCase().includes(e.productName.toLowerCase())
                                                     && s.price >= e.minFiltrPrice 
                                                     && s.price <= e.maxFiltrPrice)
  }

  const onAddProduct = (e:Product) =>{
    products.value.push(e);
    if(e.price > maxPrice.value) maxPrice.value = e.price;
    if(e.price < minPrice.value) minPrice.value = e.price;
    filtredProducts.value = products.value;
    createProductView.value = false;
  } 

</script>

<style>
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

.create-button {
  background: #94939b;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 20px;
  font-size: 14px;
}

.create-button:hover {
  background: #5a6268;
}

.title-products {
    display: flex;
    gap: 40px;
    width: 100%;
    margin-top: 30px;
}
</style>