<template>
  <aside class="sidebar">
    <div class="nav-item">
      <i class="dx-icon dx-icon-home"></i>
      <span>Главная</span>
    </div>
    <div class="nav-item">
      <i class="dx-icon dx-icon-folder"></i>
      <span>Не главная</span>
    </div>
    <div class="nav-item">
      <i class="dx-icon dx-icon-check"></i>
      <span>Совсем не главная</span>
    </div>
    <div class="nav-item">
      <i class="dx-icon dx-icon-event"></i>
      <span>Вобще левая</span>
    </div>
  </aside>
</template>

<script setup lang="ts">
</script>

<style scoped>
.sidebar {
  width: 200px;
  background: #f5f5f5;
  padding: 20px;
  border-right: 1px solid #ddd;
}

.nav-item {
  padding: 10px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.nav-item:hover {
  background: #e0e0e0;
}

/* Адаптивность для мобильных */
@media (max-width: 768px) {
  .sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid #ddd;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .nav-item {
    margin-bottom: 0;
  }
}

</style>