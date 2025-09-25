import { createRouter, createWebHistory } from 'vue-router';
import ProductList from '../pages/product-list-page.vue';
import CreateProduct from '../pages/create-product-page.vue';
import ShoppingCart from '../pages/shopping-cart.vue';
import AboutPage from '../pages/about.vue';
import ProductDetailPage from '../pages/product-detail-page.vue';
import OrderFormPage from '../pages/order-form-page.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: ProductList,  // Главная страница
  },
  {
    path: '/product/:productId',
    name: 'product-detail',
    component: ProductDetailPage,  // страница детальной информации о товаре
    props: true
  },
  {
    path: '/create-product',
    name: 'create-product',
    component: CreateProduct,  // Страница создания товара
  },
    {
    path: '/order-product',
    name: 'order-product',
    component: OrderFormPage,  // Страница покупки товара
  },
  {
    path: '/shopping-cart',
    name: 'shopping-cart',
    component: ShoppingCart,  // Страница корзины
  },
  {
    path: '/about',
    name: 'about-page',
    component: AboutPage,  // Страница "О магазине"
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
