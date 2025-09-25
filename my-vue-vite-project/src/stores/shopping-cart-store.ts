// stores/cartStore.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { CartItemProduct } from '../Types/CartItemProduct';
import type { Product } from '../Types/Product';
import type { Order } from '../Types/Order';
import { sendDataToServer } from '../utils/api';


export const useCartStore = defineStore('shopping-cart-store', () => {
  const items = ref<CartItemProduct[]>([]);

  const addItem = (item:Product) => {
    const existingItem = items.value.find(i => i.product.id === item.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      items.value.push({ product:item, quantity: 1 });
    }
  };

  const removeItem = (itemId: number) => {
    items.value = items.value.filter(item => item.product.id !== itemId);
  };


  const incrementQuantity = (itemId: number) => {
    const item = items.value.find(i => i.product.id === itemId);
    if (item) {
      item.quantity += 1;
    }
  };

  const decrementQuantity = (itemId: number) => {
    const item = items.value.find(i => i.product.id === itemId);
    if (item) {
      if (item.quantity === 1) {
        removeItem(itemId);
      } else {
        item.quantity -= 1;
      }
    }
  };

  const clearCart = () => {
    items.value = [];
  };

  const sendOrder = async (order: Order) => await sendDataToServer(order);
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB'
    }).format(price);
  };


  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  });

  const totalItems = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0);
  });

  return {
    items,
    addItem,
    removeItem,
    incrementQuantity,
    decrementQuantity,
    clearCart,
    sendOrder,
    formatPrice,
    totalPrice,
    totalItems
  };
});