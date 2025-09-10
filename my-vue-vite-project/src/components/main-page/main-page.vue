<template>
  <div class="main-layout">
    <my-header />
    
    <div class="content-wrapper">
      <my-sidebar />
      
      <main class="main-content">
        <content/>
      </main>
    </div>

    <my-footer />
  </div>
</template>

<script setup lang="ts">
  import MyHeader from './header.vue'
  import MySidebar from './sidebar.vue'
  import MyFooter from './footer.vue' 
  import content from '../content/content.vue'
</script>


<style>
.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.content-wrapper {
  display: flex;
  flex: 1;
}

.main-content {
  flex: 1;
  padding: 10px;
  background: white;
}


</style>