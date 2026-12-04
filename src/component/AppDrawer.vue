<template>
  <!-- ปุ่มเปิดเมนู (fixed มุมขวาบน ไม่กระทบ layout ของหน้า) -->
  <button
    v-if="showButton"
    type="button"
    class="app-drawer-btn"
    aria-label="เปิดเมนู"
    @click="visible = true"
  >
    <Bars :size="24" />
  </button>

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
</template>

<script setup>
// ---------- import ----------
import { useRouter } from 'vue-router'
import Drawer from 'primevue/drawer'
import Bars from '@primeicons/vue/bars'
import Home from '@primeicons/vue/home'
import ChartBar from '@primeicons/vue/chart-bar'
import SignIn from '@primeicons/vue/sign-in'
import List from '@primeicons/vue/list'
import Send from '@primeicons/vue/send'
import Calculator from '@primeicons/vue/calculator'
import Sitemap from '@primeicons/vue/sitemap'
import ShoppingCart from '@primeicons/vue/shopping-cart'

// ---------- Props ----------
// visible: เปิด/ปิด drawer (ใช้ v-model:visible ได้)
// showButton: false = ไม่แสดงปุ่มของ component (หน้าที่มีปุ่มของตัวเองอยู่แล้ว)
defineProps({
  showButton: { type: Boolean, default: true },
})
const visible = defineModel('visible', { type: Boolean, default: false })

// ---------- ของที่ import มา ----------
const router = useRouter()

// ---------- ตัวแปรทั่วไป ----------
const menuItems = [
  { label: 'Home', name: 'Home', icon: Home },
  { label: 'Chart', name: 'chart', icon: ChartBar },
  { label: 'Drawer', name: 'drawer', icon: Sitemap },
  { label: 'Ex1 (numbermom)', name: 'ex1', icon: List },
  { label: 'Plus (plus_m)', name: 'plus_m', icon: Calculator },
  { label: 'pushhavepara1', name: 'pushhavepara1', icon: Send },
  { label: 'Shop', name: 'shop', icon: ShoppingCart },
  { label: 'Login', name: 'login', icon: SignIn },
]

// ---------- function ทั่วไป ----------
function goTo(name) {
  visible.value = false
  router.push({ name })
}
</script>
