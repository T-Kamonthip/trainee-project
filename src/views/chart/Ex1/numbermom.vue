<template>
  <AppDrawer />
  <div class="mom">
    <div class="form">
      <input class="box-black input" v-model.number="num" type="number" min="1" max="100" placeholder="กรอกตัวเลข 1-100" @keyup.enter="send" />
      <button class="box-black btn" @click="send">ส่ง</button>
    </div>

    <Child :numbers="numbers" />
  </div>
</template>

<script setup>
// ---------- import ----------
import AppDrawer from '../../../component/AppDrawer.vue'
import { ref } from 'vue'
import Child from './child.vue'

// ---------- ตัวแปรทั่วไป ----------
const num = ref(null)
const numbers = ref([])

// ---------- function ทั่วไป ----------
const send = () => {
  if (num.value >= 1 && num.value <= 100) {
    numbers.value.push(num.value)
    num.value = null
  }
}
</script>

