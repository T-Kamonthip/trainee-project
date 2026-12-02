<template>
  <div class="card-container">
    <Card class="login-card">
      <template #title>
        <div class="login-title">เข้าสู่ระบบ</div>
      </template>

      <template #content>
        <form class="login-form" @submit.prevent="loginSuccess">
          <!-- ชื่อผู้ใช้ -->
          <div class="form-group">
            <label for="username">ชื่อผู้ใช้</label>
            <InputText
              id="username"
              v-model="username"
              placeholder="กรอกชื่อผู้ใช้"
            />
          </div>

          <!-- รหัสผ่าน -->
          <div class="form-group">
            <label for="password">รหัสผ่าน</label>

            <IconField class="password-field">
              <!-- ไอคอนกุญแจด้านซ้าย -->
              <InputIcon class="lock-icon">
                <Lock :size="16" />
              </InputIcon>

              <!-- ช่องกรอกรหัสผ่าน -->
              <InputText
                id="password"
                v-model="password"
                :type="mask ? 'password' : 'text'"
                placeholder="กรอกรหัสผ่าน"
                fluid
              />

              <!-- ไอคอนดวงตาด้านขวา -->
              <InputIcon class="toggle-password" @click="mask = !mask">
                <Eye v-if="mask" :size="16" />
                <EyeSlash v-else :size="16" />
              </InputIcon>
            </IconField>
          </div>

          <!-- ปุ่มเข้าสู่ระบบ -->
          <Button type="submit" label="เข้าสู่ระบบ" class="login-button" />

          <!-- ข้อความแจ้งเตือน -->
          <div v-if="message" class="error-message">
            {{ message }}
          </div>

          <!-- ปรับสีพื้นหลัง -->
          <div class="knob-container">
            <Knob
              v-model="value"
              :size="100"
              :min="0"
              :max="100"
              valueColor="#10b981"
              rangeColor="#e0e0e0"
              textColor="#000000"
            />
            <span>ปรับสีพื้นหลัง</span>
          </div>
        </form>
      </template>
    </Card>

    <!-- Popup แจ้งเตือน -->
    <ConfirmDialog group="templating">
      <template #container="{ message, acceptCallback, rejectCallback }">
        <div class="custom-confirm-dialog">
          <!-- ไอคอนแสดงสถานะ -->
          <div
            class="confirm-icon"
            :class="{
              success: message.header === 'Login Success',
              failed: message.header === 'Login Failed',
            }"
          >
            <i :class="message.icon"></i>
          </div>

          <!-- หัวข้อ Popup -->
          <h2>{{ message.header }}</h2>

          <!-- ข้อความแจ้งเตือน -->
          <p>{{ message.message }}</p>

          <!-- ปุ่มดำเนินการ -->
          <div class="confirm-actions">
            <Button
              :label="message.rejectLabel || 'Cancel'"
              class="confirm-cancel"
              @click="rejectCallback"
            />

            <Button
              :label="message.acceptLabel || 'OK'"
              class="confirm-accept"
              @click="acceptCallback"
            />
          </div>
        </div>
      </template>
    </ConfirmDialog>

    <Toast />
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useConfirm } from "primevue/useconfirm";
import { useToast } from "primevue/usetoast";
import { useRouter } from "vue-router";
import Eye from "@primeicons/vue/eye";
import EyeSlash from "@primeicons/vue/eye-slash";
import Lock from "@primeicons/vue/lock";

const router = useRouter();

// กำหนดตัวแปรสำหรับเข้าสู่ระบบ
const username = ref("");
const password = ref("");
const message = ref("");

// กำหนดตัวแปรสำหรับการซ่อน/แสดงรหัสผ่าน
const mask = ref(true);

// กำหนดค่าเริ่มต้นของ Knob
const value = ref(0);

const confirm = useConfirm();
const toast = useToast();

// เปลี่ยนสีพื้นหลังตามค่า Knob
watch(
  value,
  (newValue) => {
    const hue = 200 - (newValue * 200) / 100;

    document.body.style.backgroundColor = `hsl(${hue}, 80%, 70%)`;
  },
  { immediate: true },
);

// ฟังก์ชันเข้าสู่ระบบ
const loginSuccess = () => {
  if (!username.value.trim() || !password.value) {
    message.value = "กรุณากรอกชื่อผู้ใช้และรหัสผ่าน";
    return;
  }

  message.value = "";

  // ตรวจสอบชื่อผู้ใช้และรหัสผ่าน
  const isSuccess = username.value === "admin" && password.value === "1234";

  // แสดงกล่องแจ้งเตือนตามผลการเข้าสู่ระบบ
  confirm.require({
    group: "templating",

    header: isSuccess ? "Login Success" : "Login Failed",

    message: isSuccess
      ? "คุณเข้าสู่ระบบสำเร็จแล้ว"
      : "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง",

    icon: isSuccess ? "pi pi-check-circle" : "pi pi-exclamation-circle",

    acceptLabel: isSuccess ? "OK" : "Login Again",
    rejectLabel: "Cancel",

    // เมื่อกดยืนยัน
    accept: () => {
      if (isSuccess) {
        toast.add({
          severity: "success",
          summary: "Login Success",
          detail: "เข้าสู่ระบบสำเร็จ",
          life: 3000,
        });
        router.push({ name: "Product" });
      } else {
        password.value = "";
      }
    },

    // เมื่อกดยกเลิก
    reject: () => {
      toast.add({
        severity: "warn",
        summary: "Cancelled",
        detail: "ยกเลิกการดำเนินการ",
        life: 3000,
      });
    },
  });
};
</script>
