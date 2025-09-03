<template>
    <div class="card-rating">
        <div class="stars">
        <span 
            v-for="star in 5" 
            :key="star" 
            class="star"
            :class="{ 'filled': star <= Math.round(rate) }"
        >
            ★
        </span>
        </div>
        <span class="rating-count">({{ count }})</span>
    </div>
</template>

<script setup lang="ts">

defineProps<{
  count: number,
  rate: number
}>()
</script>

<style scoped>
.card-rating {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stars {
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

.rating-count {
  font-size: 16px;
  color: #666;
  white-space: nowrap;
}

</style>