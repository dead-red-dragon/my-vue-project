<template>
  <DxPopup
    :visible="authStore.openModal"
    :showCloseButton="true"
    title="Авторизация"
    :width="340"
    :height="'auto'"
    :dragEnabled="true"
    :closeOnOutsideClick="true"
    @hiding="onHiding"
  >
    <DxForm
      ref="formRef"
      :formData="formData"
      :colCount="1"
      :showValidationSummary="true"
      validationGroup="loginGroup"
    >
        <DxItem 
            data-field="login" 
            editor-type="dxTextBox" 
            :is-required="true" 
            :editor-options="{ placeholder: 'Логин'}"
        >
            <DxLabel text="Логин" />
            <DxValidationRule type="required" message="Логин обязателен!" />
        </DxItem>
        
        <DxItem 
            data-field="password" 
            editor-type="dxTextBox" 
            :is-required="true" 
            :editor-options="{ placeholder: 'Пароль', mode: 'password' }"
        >
            <DxLabel text="Пароль" />
            <DxValidationRule type="required" message="Пароль обязателен!" />
        </DxItem>
    </DxForm>

     <div class="buttons">
        <DxButton
            text="Войти"
            stylingMode="contained"
            type="default"
            width="100%"
            :disabled="!isFillForm"
            @click="submit"
        />
        <DxButton
            text="Отмена"
            stylingMode="text"
            width="100%"
            @click="onCancel"
        />
        <div v-if="authError" class="error">Неверный логин или пароль</div>
    </div>
  </DxPopup>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { DxPopup } from 'devextreme-vue/popup';
import { DxForm, DxItem, DxLabel, DxValidationRule } from 'devextreme-vue/form';
import { DxButton } from 'devextreme-vue/button';
import { useAuthorizationStore } from '../stores/authorization-store';
import { useRouter } from 'vue-router';

const router = useRouter();
const authStore = useAuthorizationStore();

const formData = ref({
  login: '',
  password: '',
});

const formRef = ref();
const authError = ref(false);

const isFillForm = computed(
    () => formData.value.login.trim()!=='' 
          && formData.value.password.trim()!=='');

function onHiding() {
  authStore.openModal = false;
  authError.value = false;
  resetForm();
}

function onCancel() {
  authStore.openModal = false;
  authError.value = false;
  resetForm();
}

function submit() {
  authError.value = false;

  const form = formRef.value?.instance;
  if (!form) return;

  const result = form.validate();
  if (!result.isValid) return;

  const success = authStore.login(
    formData.value.login.trim(),
    formData.value.password.trim()
  );
  
  if (success) {
    authStore.openModal = false;
    resetForm();
    router.push('/create-product')
  } else {
    authError.value = true;
  }
}

function resetForm() {
  formData.value.login = '';
  formData.value.password = '';
}
</script>

<style scoped>
.buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 15px;
}

.error {
  color: red;
  text-align: center;
  margin-top: 12px;
}
</style>
