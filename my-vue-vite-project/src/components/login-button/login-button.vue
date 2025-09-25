<template>
  <DxButton 
    class="auth-button" 
    @click="handleClick"
    :focusStateEnabled="false" 
  >
    {{ buttonText }}
  </DxButton>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAuthorizationStore } from '../../stores/authorization-store';
import { DxButton } from 'devextreme-vue';

const authStore = useAuthorizationStore();

const buttonText = computed(() =>
  authStore.isAuthorized ? `${authStore.loginName}: Выйти` : 'Войти'
);

function handleClick() {
  if (authStore.isAuthorized) {
    authStore.logout();
    authStore.openModal = false;
  } else {
    authStore.openModal = true;
  }
}
</script>

<style scoped>
.auth-button { 
  background: #4caf50;
  color: white;
  border: none;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}
</style>
