<template>
    <DxButton @click="backToAllProducts" class="back-button">
      ← Назад в корзину
    </DxButton>
</template>

<script setup lang="ts">
  import DxButton from 'devextreme-vue/button';
  import { useRouter } from 'vue-router';

  const router = useRouter();

  const backToAllProducts = ()=> {
    router.push('/shopping-cart');
  } 

</script>

<style>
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

</style>