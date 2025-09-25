<template>
  <header class="header">
    <h1 class="title">Мое приложение</h1>
    <login-button class="auth-button"/>
    <cart-badge class="cart-box"/>
  </header>
</template>

<script setup lang="ts">
import cartBadge from '../components/cart-badge/cart-badge.vue';
import LoginButton from '../components/login-button/login-button.vue';
</script>

<style scoped>
.header {
  background: #2a2a2a;
  color: white;
  padding: 15px 20px;
  text-align: center;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header h1 {
  margin: 0;
  font-size: 24px;
}

.title{
  flex-grow: 1; 
}

.auth-button{
  margin-right: 20px;
}
.cart-box{
   margin-left: auto;
}
</style>