<template>
  <div class="product-detail">
    <div class="product-container">
      
      <div class="product-main">
      
        <div class="product-image">
          <img :src="product.image" :alt="product.title" />
        </div>
        
        <div class="product-info">
          <h1 class="product-title">{{ product.title }}</h1>
          
          <div class="product-price">${{ product.price }}</div>
          
          <div class="product-category">
            <span class="label">Категория:</span>
            <span class="value">{{ product.category }}</span>
          </div>
          
          <stars-raiting
            :count="product.rating.count"
            :rate="product.rating.rate"
          />
          
          <div class="product-description">
            <h2>Описание</h2>
            <p>{{ product.description }}</p>
          </div>
          
          <slot name = "button-bar" style="button-bur">
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '../../Types/Product'
import starsRaiting from './stars-raiting.vue'

defineProps<{
  product: Product
}>()
</script>

<style scoped>
.product-detail {
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.product-container {
  max-width: 1200px;
  margin: 0 auto;
}

.product-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.product-image {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
  border-radius: 8px;
  padding: 10px;
}

.product-image img {
  max-width: 100%;
  max-height: 500px;
  object-fit: contain;
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.product-title {
  font-size: 24px;
  font-weight: 600;
  color: #2a2a2a;
  margin: 0;
  line-height: 1.3;
}

.product-price {
  font-size: 32px;
  font-weight: bold;
  color: #2c5aa0;
}

.product-category,
.product-rating {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 6px;
}

.label {
  font-weight: 500;
  color: #666;
  min-width: 80px;
}

.value {
  color: #333;
  text-transform: capitalize;
}

.rating-stars {
  display: flex;
  gap: 2px;
}

.star {
  color: #ddd;
  font-size: 16px;
}

.star.filled {
  color: #ffc107;
}

.rating-value {
  color: #666;
  font-size: 14px;
}

.product-description {
  margin: 10px 0;
}

.product-description h2 {
  font-size: 18px;
  color: #333;
  margin: 0 0 12px 0;
}

.product-description p {
  font-size: 16px;
  line-height: 1.6;
  color: #555;
  margin: 0;
}

.button-bar {
  margin-top: auto;
}
</style>