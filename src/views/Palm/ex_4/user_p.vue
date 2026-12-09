<template>
  <main class="directory">
    <div class="directory-toolbar">
      <Button
        @click="goToAdd"
        class="add-user"
        type="button"
        icon="pi pi-plus"
        label="เพิ่มผู้ใช้"
      />
    </div>
    <section class="directory-card" aria-labelledby="directory-title">
      <header class="directory-header">
        <span class="directory-icon" aria-hidden="true"
          ><i class="pi pi-users"></i
        ></span>
        <h1 id="directory-title">รายชื่อผู้ใช้</h1>
        <Select
          class="user-search"
          v-model="selectedUser"
          :options="users"
          optionLabel="name"
          dataKey="id"
          filter
          filterMatchMode="contains"
          showClear
          resetFilterOnClear
          :placeholder="search || 'ค้นหาผู้ใช้'"
          aria-label="ค้นหาผู้ใช้"
          @filter="onSearch"
          @change="search = ''"
        />
        <span v-if="users.length" class="user-count"
          >{{ filteredUsers.length }} คน</span
        >
      </header>
      <DataTable :value="filteredUsers" dataKey="id">
        <template #empty>{{
          error || (search ? "ไม่พบผู้ใช้ที่ตรงกับคำค้น" : "")
        }}</template>
        <Column field="name" header="Name" bodyClass="user-name" />
        <Column field="username" header="Username" />
        <Column field="email" header="Email" />
        <Column header="Address">
          <template #body="{ data }">
            {{ data.address.street }}, {{ data.address.suite }},
            {{ data.address.city }} {{ data.address.zipcode }}
          </template>
        </Column>
        <Column header="Actions">
          <template #body>
            <div class="row-actions">
              <ButtonText type="button" label="View" icon="pi pi-eye" text />
              <ButtonText type="button" label="Edit" icon="pi pi-pencil" text />
              <ButtonText
                type="button"
                label="Delete"
                icon="pi pi-trash"
                severity="danger"
                text
              />
            </div>
          </template>
        </Column>
      </DataTable>
    </section>
    <RouterView />
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { FilterService } from "@primevue/core/api";
import { getAllUser } from "../../../services/User_p_Service";

const users = ref([]);
const error = ref("");
const selectedUser = ref(null);
const search = ref("");
const router = useRouter();

onMounted(async () => {
  try {
    users.value = await getAllUser();
  } catch (err) {
    error.value = err.message;
  }
});

const goToAdd = () => {
  router.push({ name: "Add" });
};

function onSearch({ value }) {
  selectedUser.value = null;
  search.value = value;
}

const filteredUsers = computed(() => {
  if (selectedUser.value) return [selectedUser.value];
  return FilterService.filter(users.value, ["name"], search.value, "contains");
});
</script>
