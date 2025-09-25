<template>
  <div class="card">
    <div class="card-image">
      <img :src="product.image" :alt="product.title" @click="$emit('product-click', $props.product)"/>
    </div>
    
    <div class="card-content">
      <h3 class="card-title">{{ product.title }}</h3>
      
      <div class="card-bottom">
        <div class="card-price">
          ${{ product.price }}
        </div>
        
        <stars-raiting
            :count="product.rating.count"
            :rate="product.rating.rate"
        />
      </div>
      <DxButton 
        class="buy-button" 
        :disabled="product.id == -1" 
        :focusStateEnabled="false"
        @click="$emit('buy-click', $props.product)">
          Добавить в корзину
      </DxButton>
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { Product } from '../../Types/Product'
  import StarsRaiting from './stars-raiting.vue'
  import { DxButton } from 'devextreme-vue';

  const props = defineProps<{
    product: Product
  }>()

  const emit = defineEmits<{
    (e: 'product-click', payload: Product): void
    (e: 'buy-click', payload: Product): void
  }>();


</script>

<style scoped>
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  background: white;
  transition: transform 0.2s;
  display: block;
  height: auto;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.card-image {
  width: 100%;
  height: 200px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  cursor: pointer;
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card-title {
  font-size: 16px;
  font-weight: 500;
  margin: 0;
  line-height: 1.4;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.card-price {
  font-size: 18px;
  font-weight: bold;
  color: #2a2a2a;
  margin: 0;
}

.buy-button { 
  background: #4caf50;
  color: white;
  border: none;
  padding: 0px 10px 5px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 10px;
  align-items: center;
}

.buy-button:hover {
  background: #45a049;
}
</style>