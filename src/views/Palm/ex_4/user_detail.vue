<template>
  <Dialog
    header="รายละเอียดผู้ใช้"
    class="post-editor"
    modal
    :visible="true"
    :closable="false"
    @update:visible="closeDialog"
  >
    <p v-if="loading" role="status">กำลังโหลดรายละเอียด…</p>
    <p v-else-if="error" role="alert">{{ error }}</p>
    <template v-else-if="member">
      <h2 class="member-name">{{ member.name }}</h2>
      <dl class="member-details">
        <dt>ชื่อผู้ใช้</dt><dd>{{ member.username }}</dd>
        <dt>อีเมล</dt><dd>{{ member.email }}</dd>
        <dt>โทรศัพท์</dt><dd>{{ member.phone }}</dd>
        <dt>เว็บไซต์</dt><dd>{{ member.website }}</dd>
        <dt>บริษัท</dt><dd>{{ member.company?.name || "—" }}</dd>
        <dt>ที่อยู่</dt><dd>{{ address }}</dd>
      </dl>
    </template>
    <p v-else role="status">ไม่พบผู้ใช้นี้</p>
    <template #footer>
      <Button type="button" label="ปิด" @click="closeDialog" />
    </template>
  </Dialog>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";

const props = defineProps({
  id: { type: String, required: true },
  users: { type: Array, required: true },
  loading: Boolean,
  error: String,
});
const router = useRouter();
const member = computed(() => props.users.find(user => String(user.id) === props.id));
const address = computed(() => {
  const location = member.value?.address;
  if (!location) return "—";
  return [location.street, location.suite, location.city, location.zipcode].filter(Boolean).join(", ");
});

function closeDialog() {
  router.replace({ name: "User_p" });
}
</script>

<style scoped>
.member-name { margin: 0; color: #233d60; font-size: 1.25rem; }
.member-details {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.75rem 1.25rem;
  color: #253750;
}
.member-details dt {
  font-weight: 600;
}
.member-details dd {
  margin: 0;
  overflow-wrap: anywhere;
}
</style>
