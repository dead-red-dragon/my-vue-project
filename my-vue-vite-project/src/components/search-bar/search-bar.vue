<template>
  <div class="search-container">

    <div class="section-filter">
        <span class="search-label">Поиск по названию:</span>
        <DxTextBox
            placeholder="Поиск товара..."
            :showClearButton="true"
            @valueChanged="(e)=>searchText = e.value"
            class="search-box"
        >
        </DxTextBox>
    </div>
    <div class="section-filter">
      <div class="search-label">
        Цена: {{ priceRange[0] }} - {{ priceRange[1] }}
      </div>
      <DxRangeSlider
        :min="minPrice"
        :max="maxPrice"
        :start="priceRange[0]"
        :end="priceRange[1]"
        :step="10"
        tooltip-enabled
        @valueChanged="(e)=>priceRange = [e.value[0], e.value[1]]"
        class="price-slider"
      />
    </div>

    <DxButton
        icon="search"
        text="Найти товары"
        type="default"
        styling-mode="contained"
        class="custom-button"
        @click="onClick"
    />

  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { DxTextBox } from 'devextreme-vue/text-box'
import { DxButton } from 'devextreme-vue/button'
import { DxRangeSlider } from 'devextreme-vue/range-slider'
import type { SearchObject } from '../../Types/SearchObject';

const props = defineProps<{
  minPrice?: number
  maxPrice?: number
}>()

const emit = defineEmits<{
  (e: 'changeSearch', value: SearchObject): void
}>()

const minPrice = ref(props.minPrice ?? 0)
const maxPrice = ref(props.maxPrice ?? 1000)

watch(()=>[props.minPrice, props.maxPrice],
    ([newMin, newMax])=>{ 
        minPrice.value = newMin ?? 0; 
        maxPrice.value = newMax ?? 1000; 
        priceRange.value = [minPrice.value, maxPrice.value];
    }
);

const searchText = ref('')
const priceRange = ref<[number, number]>([minPrice.value, maxPrice.value])

function onClick() {
  emit('changeSearch', {
    productName:searchText.value, 
    minPrice:priceRange.value[0], 
    maxPrice:priceRange.value[1]});
}


</script>



<style scoped>
.search-container {
  display: flex;
  gap: 40px;
  width: 100%;
}

.search-box {
  margin: 5px 0px 30px;
}

.section-filter {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0px;
}


.search-label {
  font-weight: bold;
  font-size: 16px;
  color: #b75050;
  margin-left: 10px;
}

.price-slider {
  margin: 5px 0px 30px;
}

.custom-button {
  padding: 5px 15px 5px;
  font-size: 16px;
  font-weight: bolder;
  border-radius: 6px;
  background: #4caf50;
  color: white;
  border: none;
  margin-bottom: 30px;
  margin-top:10px;
}

</style>
