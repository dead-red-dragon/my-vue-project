import { createApp } from 'vue'
import App from './App.vue'
import router from './router';
import { createPinia } from 'pinia'
import 'devextreme/dist/css/dx.carmine.css'

const pinia = createPinia();

createApp(App)
  .use(router)
  .use(pinia)
  .mount('#app');