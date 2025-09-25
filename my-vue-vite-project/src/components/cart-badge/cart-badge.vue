<template>
  <DxButton
    class="cart-badge"
    stylingMode="text"
    icon="cart"
    :focusStateEnabled="false"
    @click="goToCart"
  >
    <span v-if="count > 0" class="count">{{ count }}</span>
  </DxButton>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useCartStore } from '../../stores/shopping-cart-store';
import { DxButton } from 'devextreme-vue/button';
import { useRouter } from 'vue-router';

const cartStore = useCartStore();
const router = useRouter();

const count = computed(() => cartStore.totalItems);

function goToCart() {
  router.push('/shopping-cart');
}
</script>

<style scoped>
.cart-badge {
  min-width: 50px;
  min-height: 45px;
  padding: 0px;
  border-radius: 25%;
  font-size: 24px;
  color: #333;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  cursor: pointer;
  background-color: white;
}
.cart-badge:hover{
  background-color: rgb(213, 213, 213);
}


.count {
  position: relative;
  top: -8apx;
  right: 5px;
  flex: 0 0 auto;
  background-color: #e74c3c;
  color: white;
  font-size: 12px;
  font-weight: bold;
  border-radius: 12px;
  min-width: 20px;
  text-align: center;
  pointer-events: none;
}
</style>
