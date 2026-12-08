<template>
  <Toast />
  <ConfirmDialog class="user-confirm" />
  <div class="user-page">
   <div class="user-page__inner">
    <div class="user-page__header">
      <h2 class="user-page__title">Users</h2>
      <span class="user-page__count">{{ users.length }} รายการ</span>
    </div>
    <div class="user-page__card">
        <div class="user-toolbar">
          <h3 class="user-toolbar__title">รายชื่อผู้ใช้</h3>
          <div class="user-toolbar__actions">
            <Select
              v-model="selectedName"
              :options="nameOptions"
              placeholder="ทุกคน"
              filter
              showClear
              class="user-toolbar__select"
            />
            <Button label="Create" icon="pi pi-plus" class="user-toolbar__create" @click="createUser" />
          </div>
        </div>
        <DataTable :value="filteredUsers" tableStyle="min-width: 50rem" stripedRows>
         
          <Column header="Name">
            <template #body="{ data }">{{ data.name }}</template>
          </Column>
          <Column header="Username">
            <template #body="{ data }">{{ data.username }}</template>
          </Column>
          <Column header="Email">
            <template #body="{ data }">{{ data.email }}</template>
          </Column>
          <Column header="Address">
            <template #body="{ data }">
              {{ data.address.street }}, {{ data.address.suite }}, {{ data.address.city }}, {{ data.address.zipcode }}
            </template>
          </Column>
          <Column header="Actions">
            <template #body="{ data }">
              <div class="action-group">
                <Button label="View" icon="pi pi-eye" size="small" severity="secondary" text @click="viewUser(data.id)" />
                <Button label="Edit" icon="pi pi-pen-to-square" size="small" severity="contrast" text @click="editUser(data.id)" />
                <Button label="Delete" icon="pi pi-trash" size="small" severity="danger" text @click="deleteUser(data)" />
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
import DataTable from "primevue/datatable";
import Column from "primevue/column";
import Button from "primevue/button";
import Select from "primevue/select";
import Toast from "primevue/toast";
import ConfirmDialog from "primevue/confirmdialog";
import { useConfirm } from "primevue/useconfirm";
import { useToast } from "primevue/usetoast";
import { useRouter } from "vue-router";
import { Service_User } from "@/services/Service_User";

const router = useRouter();
const confirm = useConfirm();
const toast = useToast();

const users = ref([]);
const selectedName = ref(null);

onMounted(async () => {
  users.value = await Service_User.getAllUsers();
});

const createUser = () => router.push({ name: "create_c" });
const viewUser = (id) => router.push({ name: "view_c", params: { id } });
const editUser = (id) => router.push({ name: "edit_c", params: { id } });

const deleteUser = (user) => {
  confirm.require({
    message: `Do you want to delete "${user.name}"?`,
    header: "Confirm Delete",
    icon: "pi pi-exclamation-triangle",
    rejectProps: { label: "Cancel", severity: "secondary", outlined: true },
    acceptProps: { label: "Delete", severity: "danger" },
    accept: async () => {
      try {
        await Service_User.deleteUser(user.id);
        users.value = users.value.filter((u) => u.id !== user.id);
        toast.add({ severity: "success", summary: "Deleted", detail: `Deleted ${user.name}`, life: 3000 });
      } catch (err) {
        toast.add({ severity: "error", summary: "Error", detail: "Delete failed", life: 3000 });
      }
    },
    reject: () => {
      toast.add({ severity: "info", summary: "Cancelled", detail: "Delete cancelled", life: 3000 });
    },
  });
};

const nameOptions = computed(() => users.value.map((u) => u.name));

const filteredUsers = computed(() =>
  selectedName.value
    ? users.value.filter((u) => u.name === selectedName.value)
    : users.value
);
</script>
