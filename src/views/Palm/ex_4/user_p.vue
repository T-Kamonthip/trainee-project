<template>
  <main class="directory">
    <div class="directory-toolbar">
      <Button
        class="add-user"
        type="button"
        icon="pi pi-arrow-left"
        label="กลับหน้าแรก"
        @click="$router.push({ name: 'Posts_p' })"
      />
    </div>
    <section class="directory-card" aria-labelledby="members-title">
      <header class="directory-header">
        <i class="pi pi-users directory-icon" aria-hidden="true"></i>
        <h1 id="members-title">รายชื่อผู้ใช้</h1>
        <span v-if="!loading && !error" class="user-count"
          >{{ users.length }} คน</span
        >
      </header>
      <DataTable :value="users" dataKey="id" :loading="loading">
        <template #empty>{{
          error || (loading ? "กำลังโหลดรายชื่อ…" : "ยังไม่มีผู้ใช้")
        }}</template>
        <Column field="name" header="ชื่อ" bodyClass="user-name" />
        <Column field="username" header="ชื่อผู้ใช้" />
        <Column field="email" header="อีเมล" />
        <Column header="รายละเอียด">
          <template #body="{ data }">
            <div class="row-actions">
              <Button
                type="button"
                label="ดูรายละเอียด"
                icon="pi pi-id-card"
                text
                @click="goToUserDetail(data.id)"
              />
            </div>
          </template>
        </Column>
      </DataTable>
    </section>

    <RouterView v-slot="{ Component }">
      <component
        :is="Component"
        v-if="Component"
        :users="users"
        :loading="loading"
        :error="error"
      />
    </RouterView>
  </main>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { getAllUsers } from "../../../services/User_p_Service";
import { useRouter } from "vue-router";

const router = useRouter();
const users = ref([]);
const loading = ref(true);
const error = ref("");

onMounted(async () => {
  try {
    users.value = await getAllUsers();
  } catch {
    error.value = "โหลดรายชื่อผู้ใช้ไม่สำเร็จ";
  } finally {
    loading.value = false;
  }
});

const goToUserDetail = (id) => {
  return router.push({ name: "User_Detail", params: { id } });
};
</script>
