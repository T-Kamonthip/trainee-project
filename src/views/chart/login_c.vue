<template>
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
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const username = ref('')
const password = ref('')
const error = ref('')
const showPopup = ref(false)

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

<style>

.container-login {
  box-sizing: border-box;
  width: 100%;
  min-height: 100vh;
  background-color: #b759b6;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}


.login-box {
  width: 100%;
  max-width: 39rem;
  box-sizing: border-box;
  padding: 3.75rem 3rem;
  background: #fff;
  border-radius: 12px;
  border-left: 7px solid;
  border-image: linear-gradient(to bottom, #8a5cf6, #5b8def) 1;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.15);
  text-align: left;
}

.login-title {
  text-align: center;
  font-size: 3.3rem;
  font-weight: 700;
  color: #222;
  margin: 0 0 3rem;
}

.field {
  margin-bottom: 2.25rem;
}

.field label {
  font-size: 1.3rem;
  color: #333;
}

.input-line {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  border-bottom: 3px solid #e5e5e5;
  padding: 0.9rem 0;
  color: #999;
  font-size: 1.5rem;
}

.input-line input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 1.5rem;
  color: #222;
}

.input-line input::placeholder {
  color: #aaa;
}

.login-error {
  color: #e53935;
  font-size: 1.1rem;
  text-align: center;
  margin: 0 0 0.5rem;
}

.login-btn {
  margin-top: 1rem;
  width: 100%;
  padding: 1.35rem;
  border: none;
  border-radius: 999px;
  color: #fff;
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  cursor: pointer;
  background: linear-gradient(to right, #4fd8d8, #a56cf0, #e43cf0);
  box-shadow: 0 12px 30px rgba(165, 108, 240, 0.35);
}

.login-btn:hover {
  opacity: 0.9;
}


.popup-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.popup-box {
  background: #fff;
  border-radius: 12px;
  padding: 2.5rem 3rem;
  text-align: center;
  min-width: 18rem;
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.3);
}

.popup-box h2 {
  margin: 0 0 0.75rem;
  color: #222;
}

.popup-box p {
  margin: 0 0 1.5rem;
  color: #555;
}

@media (max-width: 600px) {
  .login-box {
    padding: 2.5rem 1.5rem;
  }
  .login-title {
    font-size: 2.5rem;
  }
  .field label,
  .input-line,
  .input-line input,
  .login-btn {
    font-size: 1.1rem;
  }
}
</style>