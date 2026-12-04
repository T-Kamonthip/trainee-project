<template>
  <AppDrawer />
  <button class="btn-back" @click="goBack">← ย้อนกลับ</button>
    <div class="plus_mom">
        <div class ="container-plus-m">
          <input type="number" v-model.number="number1" class ="box-number1" placeholder="Input Number1">
          <p style="font-size: 5rem;">+</p>
          <input type="number" v-model.number="number2" class ="box-number1" placeholder="Input Number2">
        </div>
         <div class ="container-plus-m">
         
          <p class="equal-total">=</p>
          <PlusC :number1="number1" :number2="number2" @swap="swap" />
         
          </div>
  </div>    
 
</template>

<script setup>
import AppDrawer from '../../../component/AppDrawer.vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import PlusC from './plus_c.vue'

const router = useRouter()

// ย้อนไปหน้าก่อนหน้า (ถ้าเปิดหน้านี้ตรงๆ ไม่มีประวัติ ให้ไปหน้า Home)
const goBack = () => {
  if (window.history.state && window.history.state.back) router.back()
  else router.push({ name: 'Home' })
}

const number1 = ref(null)
const number2 = ref(null)

// สลับค่า number1 <-> number2 เมื่อลูกกดปุ่ม
const swap = () => {
  ;[number1.value, number2.value] = [number2.value, number1.value]
}
</script>
