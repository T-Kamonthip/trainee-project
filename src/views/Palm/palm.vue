<template>
  <div class="flex justify-center">
    <Card class="max-w-sm w-full">
      <template #title>เข้าสู่ระบบ</template>

      <template #content>
        <Label for="basic-inputtext">ชื่อผู้ใช้</Label>
        <div class="flex flex-col gap-1.5 mx-auto w-full max-w-xs">
          <InputText v-model="username" />
        </div>
        <Label for="basic-inputtext">รหัสผ่าน</Label>
        <div class="flex flex-col gap-1.5 mx-auto w-full max-w-xs">
          <InputText v-model="password" />
        </div>
      </template>

      <template #footer>
        <template>
          <ConfirmDialog group="templating">
            <template #message="slotProps">
              <div
                class="flex flex-column align-items-center w-full gap-3 border-bottom-1 surface-border"
              >
                <i
                  :class="slotProps.message.icon"
                  class="text-6xl text-primary-500"
                ></i>
                <p>{{ slotProps.message.message }}</p>
              </div>
            </template>
          </ConfirmDialog>
          <div class="card flex justify-content-center">
            <Button @click="showTemplate()" label="Save"></Button>
          </div>
          <Toast />
        </template>

        <div class="flex flex-col gap-4"></div>
        <Button @click="loginSuccess" class="w-full">เข้าสู่ระบบ</Button>
        <div class="text-center text-red-500">{{ message }}</div>

        <div class="flex justify-center mt-2">
          <Knob v-model="value" />
        </div>
      </template>

      <template>
        <div class="flex justify-center">
          <Knob v-model="value" />
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useConfirm } from "primevue/useconfirm";
import { useToast } from "primevue/usetoast";

const username = ref("");
const password = ref("");
const message = ref("");

// เพิ่มค่า Knob
const value = ref(0);

// เปลี่ยนสีพื้นหลัง Body ตามค่า Knob
watch(
  value,
  (newValue) => {
    const hue = 200 - (newValue * 200) / 100;

    document.body.style.backgroundColor = `hsl(${hue}, 80%, 70%)`;
  },
  { immediate: true },
);

const confirm = useConfirm();
const toast = useToast();

const loginSuccess = () => {
  if (username.value === "admin" && password.value === "1234") {
    message.value = "";

    confirm.require({
      group: "templating",
      header: "Login Success",
      message: "คุณเข้าสู่ระบบสำเร็จแล้ว",

      acceptLabel: "Save",
      rejectLabel: "Cancel",

      accept: () => {
        toast.add({
          severity: "success",
          summary: "Confirmed",
          detail: "You have accepted",
          life: 3000,
        });
      },

      reject: () => {
        toast.add({
          severity: "error",
          summary: "Rejected",
          detail: "You have rejected",
          life: 3000,
        });
      },
    });
  } else {
    confirm.require({
      group: "templating",
      header: "Login Failed",
      message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง",
      icon: "pi pi-exclamation-circle",
      acceptLabel: "Login Again",
      rejectLabel: "Cancel",

      accept: () => {
        toast.add({
          severity: "success",
          summary: "Confirmed",
          detail: "You have accepted",
          life: 3000,
        });
      },

      reject: () => {
        toast.add({
          severity: "error",
          summary: "Rejected",
          detail: "You have rejected",
          life: 3000,
        });
      },
    });
  }
};
</script>
