<template>
  <div class="user-page user-page--fit">
    <div class="user-page__inner">
      <WorkNav />
      <div class="user-page__header">
        <h2 class="user-page__title">Users</h2>
        <span class="user-page__count">{{ filteredUsers.length }} รายการ</span>
      </div>
      <div class="user-page__card">
        <div class="user-toolbar">
          <h3 class="user-toolbar__title">User</h3>
          <div class="user-toolbar__actions">
            <InputText v-model="keyword" placeholder="ค้นหา ชื่อ / username / email" class="user-toolbar__keyword" />
          </div>
        </div>
        <DataTable :value="filteredUsers" :loading="loading" scrollable scrollHeight="flex" tableStyle="min-width: 50rem" stripedRows paginator :rows="8" :rowsPerPageOptions="[8, 10]">
          <Column field="id" header="ID" bodyClass="col-id" style="width: 5rem" />
          <Column field="name" header="Name" />
          <Column field="username" header="Username" />
          <Column field="email" header="Email" />
          <Column field="phone" header="Phone" />
          <Column header="Actions">
            <template #body="{ data }">
              <div class="action-group">
                <Button label="Detail" icon="pi pi-eye" size="small" severity="secondary" text
                  @click="viewDetail(data.id)" />
              </div>
            </template>
          </Column>
        </DataTable>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import InputText from "primevue/inputtext";
import WorkNav from "./WorkNav.vue";
import { Service_User } from "@/services/Service_User";

// ของที่ import มา
const router = useRouter();

// ตัวแปรทั่วไป
const users = ref([]);
const loading = ref(false);
const keyword = ref("");

onMounted(async () => {
  loading.value = true;
  try {
    users.value = await Service_User.getAllUsers();
  } finally {
    loading.value = false;
  }
});

// function ทั่วไป
const viewDetail = (id) => router.push({ name: "userdetail_c", params: { id } });

// computed / watch
const filteredUsers = computed(() => {
  const k = keyword.value.trim().toLowerCase();
  return k
    ? users.value.filter((u) =>
        [u.name, u.username, u.email].some((v) => v.toLowerCase().includes(k)))
    : users.value;
});
</script>
