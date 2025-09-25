import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Product } from '../Types/Product'
import type { FilterObject } from '../Types/SearchObject'
import { getAllProducts, getProduct } from '../utils/api'


export const useProductStore = defineStore('product-store', () => {
  const products = ref<Product[]>([])
  const filtredProducts = ref<Product[]>([])
  
  const maxPrice = ref(0);
  const minPrice = ref(0);

  const getDefaultFilterObj = ():FilterObject => ({
    productName:'', 
    maxFiltrPrice: maxPrice.value, 
    minFiltrPrice: minPrice.value,
  });
  const filter = ref<FilterObject>(getDefaultFilterObj());
  
  const getEmptyProduct = (prodictId:number = -1):Product=>({
    id:prodictId,
    title:'',
    price:0,
    description:'',
    category:'',
    image:'',
    rating:{count:0, rate:0},
  });

  watch([filter, products],
    ([newFilter, newProducts]) => {
      filtredProducts.value = newProducts.filter(s=>s.title.toLowerCase().includes(newFilter.productName.toLowerCase())
                                                    && s.price >= newFilter.minFiltrPrice 
                                                    && s.price <= newFilter.maxFiltrPrice);
                                                    
      const isDefaultMinFilterPrice:boolean = filter.value.minFiltrPrice == minPrice.value;
      const isDefaultMaxFilterPrice:boolean = filter.value.maxFiltrPrice == maxPrice.value;

      maxPrice.value = newProducts.reduce((max, cur) => (max < cur.price ? cur.price : max), 0);
      minPrice.value = newProducts.reduce((min, cur) => (min > cur.price ? cur.price : min), maxPrice.value);  
      
      if(isDefaultMinFilterPrice) filter.value.minFiltrPrice = minPrice.value;
      if(isDefaultMaxFilterPrice) filter.value.maxFiltrPrice = maxPrice.value;
    },
    {deep:true, immediate:true}
  );


  const AddProduct = (product:Product) => products.value.push(product);

  const loadAllProducts = async () => {products.value = await getAllProducts()}
  const loadProductById = async (id:number) => await getProduct(id) ?? getEmptyProduct(id);

  return {
    AddProduct,
    filter,
    maxPrice,
    minPrice,
    products,
    filtredProducts,
    getDefaultFilterObj,
    loadAllProducts,
    getEmptyProduct,
    loadProductById
  }
})