<script setup lang="ts">
    import type { PropType } from 'vue';
    import type { shortProduct } from '../Types/ShortPproduct';
    
    const props = defineProps({product:{type:Object as PropType<shortProduct>, requaired: true}})
            
</script>
<template>
    <div>{{ product?.title }}</div>
    <img :src="product?.image" alt="Продукт!" width="100" height="100">
    <div>Цена: {{ product?.price }}</div>
    <div>Рейтинг: {{ product?.countrating }}</div>

</template>
<style scoped></style>