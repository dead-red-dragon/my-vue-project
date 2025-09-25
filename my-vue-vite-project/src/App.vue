<template>
  <mainPage/>
  <LoginPopup v-if="authStore.openModal"/>
</template>

<script setup lang="ts">

  import mainPage from './layout/main-content.vue';
  import LoginPopup from './pages/login-popup.vue';
  import { useAuthorizationStore } from './stores/authorization-store';

  const authStore = useAuthorizationStore();

</script>
