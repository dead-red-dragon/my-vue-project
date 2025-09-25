import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAuthorizationStore = defineStore('authorization', () => {
  const isAuthorized = ref(false);
  const openModal = ref(false);
  const loginError = ref('');
  const loginName = ref('');

  const users: Record<string, string> = {
    'admin': '1234',
    'user': 'password'
  };

  const login = (username: string, password: string): boolean => {
    if (users[username] && users[username] === password) {
      isAuthorized.value = true;
      loginError.value = '';
      loginName.value = username;
      return true;
    } else {
      isAuthorized.value = false;
      loginError.value = 'Неверный логин или пароль';
      return false;
    }
  };

  const logout = () => {
    isAuthorized.value = false;
    loginError.value = '';
    loginName.value = '';
  };

  return {
    isAuthorized,
    loginError,
    openModal,
    loginName,
    login,
    logout
  };
});
