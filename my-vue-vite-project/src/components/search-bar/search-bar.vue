<template>
  <div class="search-container">

    <div class="section-filter">
        <span class="search-label">Поиск по названию:</span>
        <DxTextBox
            v-model = "filterObj.productName" 
            placeholder="Поиск товара..."
            :showClearButton="true"
            class="search-box"
        >
        </DxTextBox>
    </div>
    <div class="section-filter">
      <div class="search-label">
        Цена: {{ filterObj.minFiltrPrice }} - {{ filterObj.maxFiltrPrice }}
      </div>
      <DxRangeSlider
        :min="productStore.minPrice"
        :max="productStore.maxPrice"
        :start="filterObj.minFiltrPrice"
        :end="filterObj.maxFiltrPrice"
        :step="10"
        tooltip-enabled
        @valueChanged="(e)=>{
          filterObj.minFiltrPrice = e.value[0]; 
          filterObj.maxFiltrPrice = e.value[1]
          }"
        class="price-slider"
      />
    </div>

    <DxButton
        text="Очистить"
        type="default"
        styling-mode="contained"
        class="custom-button"
        @click="onClear"
    />

  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { DxTextBox } from 'devextreme-vue/text-box'
import { DxButton } from 'devextreme-vue/button'
import { DxRangeSlider } from 'devextreme-vue/range-slider'
import type { FilterObject } from '../../Types/SearchObject';
import { useProductStore } from '../../stores/product-store';

var productStore = useProductStore();

const filterObj = ref<FilterObject>(productStore.filter);

const onClear = () => {
  filterObj.value = productStore.getDefaultFilterObj();
  productStore.filter = filterObj.value;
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
