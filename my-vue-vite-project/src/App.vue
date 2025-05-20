<script setup lang="ts">
import { ref } from 'vue';
import HelloWorld from './components/HelloWorld.vue'

type Person = {
  name: string;
  age: number;
}

const userList:Person[] = [
  {name:'Василий Пупкин', age:1000},
  {name:'Николай Рерих', age:150},
  {name:'Даня Милохин', age:23},
  {name:'Фома Аквинский', age:800},
  {name:'Нильс Бор', age:139}
];

let visibleList = ref(true);
let visibleAges = ref(false);
let redColor = ref(true)

const showList = () => visibleList.value = !visibleList.value;
const showAge = () => visibleAges.value = !visibleAges.value;


</script>

<template>
  <div>
    <button @click="showAge"> {{visibleAges? 'скрыть возраст':'показать возраст'}} </button>
  </div>
  <div :class = "{class1: redColor, class2: !redColor}"  @mouseover="redColor = !redColor" @mouseout="redColor = !redColor">
    <ul v-if="visibleList">
      <li v-for = "user in userList" :key = "user.name">
          <span>ИМЯ: {{ user.name }}</span> <span v-if = "visibleAges">; ВОЗРАСТ: {{ user.age }}</span>
      </li>
    </ul>
  </div>
  <div>
    <button @click="showList"> {{visibleList? 'СКРЫТЬ ВСЕ!!!':'ЯВИТЬ ВСЕ!!!'}} </button>
  </div>
  
</template>

<style scoped>
  .class1{
    color: red;
    text-align: left;
  }
  .class2{
    color: green;
    text-align: left;
  }
</style>
