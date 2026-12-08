<template>
  <Dialog
    header="เพิ่มผู้ใช้"
    modal
    :visible="true"
    @update:visible="
      (visible) => {
        if (!visible) router.replace({ name: 'User_p' });
      }
    "
  />
</template>

<script setup>
import Dialog from "primevue/dialog";
import { useRouter } from "vue-router";

const router = useRouter();
</script>
