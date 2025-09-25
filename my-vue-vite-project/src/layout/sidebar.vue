<template>
  <aside class="sidebar">
    <div class="nav-item" @click="goToHome">
      <i class="dx-icon dx-icon-home"></i>
      <span>Главная</span>
    </div>
    <div v-if = "authStore.isAuthorized" class="nav-item" @click="goToCreateProduct">
      <i class="dx-icon dx-icon-folder"></i>
      <span>Создать товар</span>
    </div>
    <div class="nav-item" @click="goToShoppingCart">
      <i class="dx-icon dx-icon-check"></i>
      <span>Корзина</span>
    </div>
    <div class="nav-item" @click="goToAboutPage">
      <i class="dx-icon dx-icon-event"></i>
      <span>О магазине</span>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthorizationStore } from '../stores/authorization-store';


const authStore = useAuthorizationStore();
const router = useRouter();

const goToHome = () => {
  router.push('/');
};

const goToCreateProduct = () => {
  router.push('/create-product');
};

const goToShoppingCart = () => {
  router.push('/shopping-cart');
};

const goToAboutPage = () => {
  router.push('/about');
};
</script>

<style scoped>
.sidebar {
  width: 200px;
  background: #f5f5f5;
  padding: 20px;
  border-right: 1px solid #ddd;
}

.nav-item {
  padding: 10px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.nav-item:hover {
  background: #e0e0e0;
}

@media (max-width: 768px) {
  .sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid #ddd;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .nav-item {
    margin-bottom: 0;
  }
}
</style>
