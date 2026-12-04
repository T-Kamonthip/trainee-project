<template>
  <AppDrawer />
  <div class="container-login">
    <div class="login-box">
      <h1 class="login-title">Login</h1>

      <form @submit.prevent="handleLogin">
        <div class="field">
          <label for="username">Username</label>
          <div class="input-line">
            <i class="pi pi-user"></i>
            <input
              id="username"
              v-model="username"
              type="text"
              placeholder="Type your username"
            />
          </div>
        </div>

        <div class="field">
          <label for="password">Password</label>
          <div class="input-line">
            <i class="pi pi-lock"></i>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="Type your password"
            />
          </div>
        </div>

        <p v-if="error" class="login-error">{{ error }}</p>

        <button type="submit" class="login-btn">LOGIN</button>
      </form>
    </div>

    <!-- popup ล็อกอินสำเร็จ -->
    <div v-if="showPopup" class="popup-overlay">
      <div class="popup-box">
        <h2>ล็อกอินสำเร็จ</h2>
        <p>ยินดีต้อนรับ {{ username }}</p>
        <button class="login-btn" @click="goNext">ตกลง</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import AppDrawer from '../../component/AppDrawer.vue'
// ---------- import ----------
import { ref } from 'vue'
import { useRouter } from 'vue-router'

// ---------- ของที่ import มา ----------
const router = useRouter()

// ---------- ตัวแปรทั่วไป ----------
const username = ref('')
const password = ref('')
const error = ref('')
const showPopup = ref(false)

// ---------- function ทั่วไป ----------
function handleLogin() {
  if (username.value === 'cza' && password.value === '1234') {
    error.value = ''
    showPopup.value = true
  } else {
    error.value = 'Username หรือ Password ไม่ถูกต้อง'
  }
}

function goNext() {
  showPopup.value = false
  router.push({ name: 'drawer' })
}
</script>


