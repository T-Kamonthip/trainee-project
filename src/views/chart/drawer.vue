<template>
  <div class="drawer-content">
    <!-- แถบด้านบน -->
    <div class="bar_darwer">
      <button type="button" class="menu-btn" @click="visible = true">
        <Bars :size="24" />
      </button>
      <span class="bar-title">Drawer</span>
    </div>

    <p>Drawer Content</p>

    <!-- เมนูเลื่อนออกด้านข้าง (component) -->
    <AppDrawer v-model:visible="visible" :showButton="false" />
  </div>
</template>

<script setup>
// ---------- import ----------
import { ref } from 'vue'
import Bars from '@primeicons/vue/bars'
import AppDrawer from '../../component/AppDrawer.vue'

// ---------- ตัวแปรทั่วไป ----------
const visible = ref(false)
</script>
