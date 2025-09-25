<template>
  <div class="order-form">
    <h2>Оформление заказа</h2>
    
    <div class="items-list">
        <OrderItemProduct
          v-for="item in cartStore.items"
          :key="item.product.id"
          :item="item"
        />
        <div class="total">
          <strong>Итого: {{ cartStore.formatPrice(cartStore.totalPrice) }}</strong>
        </div>

      </div>
    
    <DxForm :form-data="formData" ref="formRef">
      <DxGroupItem caption="Есть ли у вас промокод?">
        <DxItem 
          data-field="promoCode" 
          editor-type="dxTextBox"
          :editor-options="{ placeholder: 'Введите промокод (если есть)' }"
        >
          <DxLabel text="Промокод" />
        </DxItem>
      </DxGroupItem>

      <DxGroupItem caption="Данные пользователя">
        <DxItem 
          data-field="customer.fullName" 
          editor-type="dxTextBox"
          :editor-options="{ placeholder: 'Введите ваше ФИО' }"
        >
          <DxLabel text="ФИО" />
          <DxValidationRule type="required" message="Обязательное поле"/>
          <DxValidationRule 
            type="pattern" 
            :pattern="/^(?=\S*(?:\s+\S+){2}\s*$).{5,}$/" 
            message="Только кириллица, минимум 5 символов, и три слова"
          />
        </DxItem>
        
        <DxItem 
          data-field="customer.birthDate" 
          editor-type="dxDateBox"
          :editor-options="{ placeholder: 'Выберите дату', type: 'date' }"
        >
          <DxLabel text="Дата рождения" />
          <DxValidationRule type="required" message="Обязательное поле"/>
          <DxValidationRule 
            type="custom"
            :validation-callback="({value}) => new Date(value) < new Date()"
            message="дата рождения не может быть в будущем!"
          />
          <DxValidationRule 
            type="custom"
            :validation-callback="({value}) => {
              const minDate = new Date();
              minDate.setFullYear(minDate.getFullYear() - 150);
              return new Date(value) > minDate }"
            message="возраст никак не может быть больше 150 лет!"
          />
        </DxItem>
      </DxGroupItem>

      <DxGroupItem caption="Адрес доставки">
        <DxItem 
          data-field="customer.address" 
          editor-type="dxTextBox"
          :editor-options="{ placeholder: 'Город, улица, дом' }"
        >
          <DxLabel text="Адрес" />
          <DxValidationRule type="required" message="Обязательное поле"/>
          <DxValidationRule 
            type="pattern" 
            :pattern="/^[а-яА-ЯёЁ0-9\s\.,-]{10,}$/" 
            message="Только кириллица, и минимум 10 символов"
          />
        </DxItem>
      </DxGroupItem>

      <DxGroupItem caption="Данные карты">
        <DxItem 
          data-field="payment.cardNumber" 
          editor-type="dxTextBox"
          :editor-options="{ 
            placeholder: '0000 0000 0000 0000', 
            mask: '0000 0000 0000 0000'
          }"
        >
          <DxLabel text="Номер карты" />
          <DxValidationRule type="required" message="Обязательное поле"/>
          <DxValidationRule 
            type="pattern" 
            :pattern="/^\d{16}$/" 
            message="Ровно 16 цифр"
          />
        </DxItem>
        
        <DxItem 
          data-field="payment.cardExpiry" 
          editor-type="dxTextBox"
          :editor-options="{ 
            placeholder: 'MMYY', 
            mask: '00/00'
          }"
        >
          <DxLabel text="Срок действия" />
          <DxValidationRule type="required" message="Обязательное поле"/>
          <DxValidationRule 
            type="pattern" 
            :pattern="/^\d{4}$/" 
            message="Ровно 4 цифры (MMYY)"
          />
        </DxItem>
        
        <DxItem 
          data-field="payment.cardCvv" 
          editor-type="dxTextBox"
          :editor-options="{ 
            placeholder: '000', 
            mask: '000'
          }"
        >
          <DxLabel text="CVV" />
          <DxValidationRule type="required" message="Обязательное поле"/>
          <DxValidationRule 
            type="pattern" 
            :pattern="/^\d{3}$/" 
            message="Ровно 3 цифры"
          />
        </DxItem>
      </DxGroupItem>

      <DxGroupItem caption="Согласие на обработку данных">
        <DxItem data-field="agreeWithTerms" editor-type="dxCheckBox">
          <DxLabel text="Согласен с правилами обработки заказа" />
          <DxValidationRule 
            type="required" 
            message="Необходимо ваше согласие"
          />
        </DxItem>
      </DxGroupItem>



      <DxButtonItem
        :button-options="{
          text: 'Оформить заказ',
          type: 'default',
          width: '100%', 
          onClick: submitOrder,
          disabled: !isValidForm
        }"
      />
    </DxForm>
  </div>
</template>

<script setup lang="ts">
import { 
  DxForm, 
  DxItem, 
  DxLabel, 
  DxButtonItem, 
  DxValidationRule,
  DxGroupItem
} from 'devextreme-vue/form'
import { ref, watch } from 'vue'
import type { Order } from '../../Types/Order'
import { alert} from 'devextreme/ui/dialog';
import { useCartStore } from '../../stores/shopping-cart-store';
import OrderItemProduct from '../../components/product/order-item-product.vue'
  
const cartStore = useCartStore();

const emit = defineEmits<{
  (e: 'send-order', result: Order): void
}>()

const formData = ref({
  customer: {
    fullName: '',
    birthDate: null,
    address: '',
  },
  payment: {
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  },
  promoCode: '',
  agreeWithTerms: false,
  productsList: cartStore.items
})

const formRef = ref()
const isValidForm = ref(false)

watch(
  formData,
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

const submitOrder = async () => {  
  try {
    const validationResult = await formRef.value.instance.validate();
    
    if (!validationResult.isValid) {
      console.log('Форма невалидна');
      alert('Форма не валидна!', 'Ашипка!!');
      return
    }

    const orderData: Order = formData.value
    console.log('вот что мы отправляем: ' + JSON.stringify(orderData, null, 2));
    emit('send-order', orderData)
    alert('Данные сохранены!', 'Успех!');    
  } 
  catch (error) {
    console.error('Возникла ошибка при отправке заказа:', error);
    alert('Ничего не получилось!', 'Это провал!');
  }
}

</script>

<style scoped>
.order-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-width: 60%;
  margin: 0 auto;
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
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

:deep(.dx-field-item-label) {
  font-weight: bold !important;
  white-space: normal !important; 
  word-break: break-word !important;
  min-width: 180px;  
}


:deep(.dx-button) {
  margin-top: 20px !important;
  padding: 12px !important;
}

.items-list {
  max-height: 400px;
  overflow-y: auto;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 20px;
}

.total {
  font-size: 18px;
  text-align: right;
  margin:8px;
}
</style>