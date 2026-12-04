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

    <!-- เมนูเลื่อนออกด้านข้าง -->
    <Drawer v-model:visible="visible" header="Menu" :showCloseIcon="false">
      <ul class="menu-list">
        <li
          v-for="item in menuItems"
          :key="item.name"
          class="menu-item"
          @click="goTo(item.name)"
        >
          <component :is="item.icon" :size="18" />
          <span>{{ item.label }}</span>
        </li>
      </ul>
    </Drawer>
  </div>
</template>

<script setup>
// ---------- import ----------
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Drawer from 'primevue/drawer'
import Bars from '@primeicons/vue/bars'
import Home from '@primeicons/vue/home'
import ChartBar from '@primeicons/vue/chart-bar'
import SignIn from '@primeicons/vue/sign-in'

// ---------- ของที่ import มา ----------
const router = useRouter()

// ---------- ตัวแปรทั่วไป ----------
const visible = ref(false)

const menuItems = [
  { label: 'Home', name: 'Home', icon: Home },
  { label: 'Chart', name: 'chart', icon: ChartBar },
  { label: 'Login', name: 'login', icon: SignIn }
]

// ---------- function ทั่วไป ----------
function goTo(name) {
  visible.value = false
  router.push({ name })
}
</script>
