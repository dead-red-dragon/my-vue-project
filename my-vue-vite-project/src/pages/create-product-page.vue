<template>
  <div class="container">
    <div class="form-container">
        <DxForm :form-data="product" ref="formRef" :show-validation-summary="true">
            <DxGroupItem caption="Информация о продукте">
                <DxItem 
                    data-field="title" 
                    editor-type="dxTextBox" 
                    :is-required="true" 
                    :editor-options="{ placeholder: 'Введите наименование продукта'}"
                >
                    <DxLabel text="Название" />
                    <DxValidationRule type="required" message="Название обязательно" />
                </DxItem>

                <DxItem
                    data-field="price"
                    editor-type="dxNumberBox"
                    :editor-options="{ min: 0, showSpinButtons: true, format: 'currency',  placeholder: 'Введите цену продукта' }"
                    :is-required="true"
                >
                    <DxLabel text="Цена" />
                    <DxValidationRule type="required" message="Цена обязательна" />
                    <DxValidationRule type="range" :min="0" message="Цена должна быть неотрицательной" />
                </DxItem>

                <DxItem 
                    data-field="description" 
                    editor-type="dxTextArea" 
                    :editor-options="{ placeholder: 'Введите описание продукта'}"
                >
                    <DxLabel text="Описание" />
                </DxItem>

                <DxItem 
                    data-field="category" 
                    editor-type="dxTextBox" 
                    :editor-options="{ placeholder: 'Введите категорию продукта'}"
                >
                    <DxLabel text="Категория" />
                </DxItem>

                <DxItem 
                    data-field="image"
                    editor-type="dxTextBox"
                    :editor-options="{ onValueChanged: (e:any)=>imageUrl = e.value, placeholder: 'Введите URL изображения'}"
                >
                    <DxLabel text="URL изображения" />                    
                    <DxValidationRule
                        type="pattern"
                        pattern="https?://([a-zA-Z0-9\-]+\.)+[a-zA-Z]{2,}(/.*)?"
                        message="Введите корректный URL (например, https://example.com)"
                    />
                </DxItem>
            </DxGroupItem>

            <DxGroupItem caption="Рейтинг">
                <DxItem
                    data-field="rating.rate"
                    editor-type="dxNumberBox"
                    :editor-options="{ min: 0, max: 5, showSpinButtons: true, step: 0.1, format: 'fixedPoint', placeholder: 'Введите рейтинг' }"
                >
                    <DxLabel text="Rate" />
                    <DxValidationRule type="range" :min="0" :max="5" message="Рейтинг от 0 до 5" />
                </DxItem>

                <DxItem
                    data-field="rating.count"
                    editor-type="dxNumberBox"
                    :editor-options="{ min: 0, showSpinButtons: true, format: 'fixedPoint', placeholder: 'Введите количество оценок'}"
                >
                    <DxLabel text="Count" />
                    <DxValidationRule type="range" :min="0" message="Рейтинг не может быть отрицательным" />
                </DxItem>
            </DxGroupItem>
        </DxForm>

        <div class="button-group">
            <DxButton
                text="Создать продукт"
                type="success"
                width="200px"
                stylingMode="contained"
                @click="onSubmit"
                :disabled = "!isValidForm"
                :focusStateEnabled="false" 
            />
            <DxButton
                text="Отмена"
                type="back"
                width="200px"
                stylingMode="contained"
                @click="onCancel"
                :focusStateEnabled="false" 
            />
        </div>
    </div>
    
    <div class="image-preview" v-if="imageUrl">
      <img :src="imageUrl" alt="Preview Image" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from 'vue';

import { 
  DxForm, 
  DxItem, 
  DxLabel, 
  DxValidationRule,
  DxGroupItem
} from 'devextreme-vue/form';
import { alert} from 'devextreme/ui/dialog';
import DxButton from 'devextreme-vue/button';
import type { Product } from '../Types/Product';
import { useRouter } from 'vue-router';
import { useProductStore } from '../stores/product-store';

const router = useRouter();
const productStore = useProductStore();

const product = reactive<Product>({
  id: Date.now(),
  title: '',
  price: 0,
  description: '',
  category: '',
  image: '',
  rating: {
    rate: 0,
    count: 0,
  },
});

const formRef = ref();
const imageUrl = ref('');
const isValidForm = ref(false)

watch(
  product,
  async () => {
    if (!formRef.value) {
      isValidForm.value = false
      return
    }
    const result = await formRef.value.instance.validate()
    isValidForm.value = result.isValid
  },
  { deep: true, immediate: true }
)


async function onSubmit() {
    const validationResult = await formRef.value.instance.validate();
    
    if (!validationResult.isValid) {
      console.log('Форма невалидна');
      alert('Форма не валидна!', 'Ашипка!!');
      return
    }
    productStore.AddProduct(product);
    alert('Данные сохранены!', 'Успех!');
    router.push('/');
}

function onCancel() {
  router.back();
}

</script>

<style scoped>
.container {
  display: flex;
  gap: 20px;
}

.form-container {
  display: flex;
  width: 70%;
  flex-direction: column;
  gap: 20px;
}


.image-preview {
  width: 30%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.image-preview img {
  max-width: 100%;
  max-height: 400px;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 0 8px rgba(0,0,0,0.1);
}

:deep(.dx-group-caption) {
  font-size: 18px !important;
  font-weight: bold !important;
  margin: 20px 0 15px 0 !important;
  color: #2c3e50 !important;
  padding-bottom: 8px !important;
  border-bottom: 2px solid #3498db !important;
}

:deep(.dx-form) {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}


:deep(.dx-field-item-label) {
  font-weight: bold !important;
  white-space: normal !important;
  word-break: break-word !important;
  min-width: 180px;
}

.button-group {
  display: flex;
  justify-content: flex-end; 
  gap: 20px;
}

:deep(.dx-button) {
  margin-top: 20px !important;
  padding: 12px !important;
}
</style>
