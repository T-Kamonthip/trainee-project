<template>
  <Toast />
  <ConfirmDialog class="user-confirm" />
  <div class="user-page user-page--fit">
   <div class="user-page__inner">
    <WorkNav />
    <div class="user-page__header">
      <h2 class="user-page__title">Posts</h2>
      <span class="user-page__count">{{ filteredPosts.length }} รายการ</span>
    </div>
    <div class="user-page__card">
        <div class="user-toolbar">
          <h3 class="user-toolbar__title">Post</h3>
          <div class="user-toolbar__actions">
            <InputText v-model="keyword" placeholder="ค้นหา title" class="user-toolbar__keyword" />
            <Select
              v-model="selectedUserId"
              :options="users"
              optionLabel="name"
              optionValue="id"
              placeholder="ทุกคน"
              filter
              showClear
              class="user-toolbar__select"
              @clear="clearUser"
            />
            <Button label="Search" icon="pi pi-search" class="user-toolbar__search" @click="search" />
            <Button label="Create" icon="pi pi-plus" class="user-toolbar__create" @click="createPost" />
          </div>
        </div>
        <DataTable v-model:first="first" :value="filteredPosts" scrollable scrollHeight="flex" :loading="loading" tableStyle="min-width: 50rem" stripedRows paginator :rows="12" :rowsPerPageOptions="[5, 10, 20]">
          <Column field="id" header="ID" bodyClass="col-id" style="width: 5rem" />
          <Column header="Author" bodyClass="col-author">
            <template #body="{ data }">
              <span class="author-chip">{{ data.user?.name ?? "-" }}</span>
            </template>
          </Column>
          <Column header="Title" bodyClass="col-title">
            <template #body="{ data }"><div class="clamp-2">{{ data.title }}</div></template>
          </Column>
          <Column header="Body" bodyClass="col-body">
            <template #body="{ data }"><div class="clamp-2">{{ data.body }}</div></template>
          </Column>
          <Column header="Actions">
            <template #body="{ data }">
              <div class="action-group">
                <Button label="View" icon="pi pi-eye" size="small" severity="secondary" text @click="viewPost(data.id)" />
                <Button label="Edit" icon="pi pi-pen-to-square" size="small" severity="contrast" text @click="editPost(data.id)" />
                <Button label="Delete" icon="pi pi-trash" size="small" severity="danger" text @click="deletePost(data)" />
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
import { useRouter, useRoute } from "vue-router";
import DataTable from "primevue/datatable";
import Column from "primevue/column";
import Button from "primevue/button";
import Select from "primevue/select";
import Toast from "primevue/toast";
import ConfirmDialog from "primevue/confirmdialog";
import InputText from "primevue/inputtext";
import { useConfirm } from "primevue/useconfirm";
import { useToast } from "primevue/usetoast";
import WorkNav from "./WorkNav.vue";
import { Service_User } from "@/services/Service_User";

// ของที่ import มา
const router = useRouter();
const route = useRoute();
const confirm = useConfirm();
const toast = useToast();

// ตัวแปรทั่วไป
const users = ref([]);
const posts = ref([]);
const selectedUserId = ref(null);
const appliedUserId = ref(null);
const keyword = ref("");
const loading = ref(false);
const first = ref(0); // index แถวแรกของหน้าที่แสดง (รีเซ็ตเมื่อค้นหา)
let requestSeq = 0;

onMounted(async () => {
  // มาจากหน้า user detail (?userId=) -> กรองโพสต์ของ user นั้นทันที
  const q = Number(route.query.userId);
  if (q) selectedUserId.value = appliedUserId.value = q;
  users.value = await Service_User.getAllUsers();
  await loadPosts();
});

// function ทั่วไป
const loadPosts = async () => {
  const seq = ++requestSeq;
  loading.value = true;
  try {
    const result = await Service_User.getAllPost(appliedUserId.value);
    if (seq !== requestSeq) return; // มีการค้นหาใหม่กว่า ทิ้งผลเก่า
    posts.value = result;
    first.value = 0;
  } catch (err) {
    if (seq !== requestSeq) return;
    toast.add({ severity: "error", summary: "Error", detail: "Load posts failed", life: 3000 });
  } finally {
    if (seq === requestSeq) loading.value = false;
  }
};

// กดค้นหา -> เรียก API เฉพาะโพสต์ของ user ที่เลือก
const search = async () => {
  appliedUserId.value = selectedUserId.value;
  await loadPosts();
};

// กด x ที่ dropdown -> ค้นหาใหม่เป็น "ทุกคน" (ตั้งค่าเองเพราะ v-model อาจยังไม่อัปเดตตอน event clear)
const clearUser = async () => {
  selectedUserId.value = null;
  await search();
};

const createPost = () => router.push({ name: "create_c" });
const viewPost = (id) => router.push({ name: "view_c", params: { id } });
const editPost = (id) => router.push({ name: "edit_c", params: { id } });

const deletePost = (post) => {
  confirm.require({
    message: `Do you want to delete post #${post.id}?`,
    header: "Confirm Delete",
    icon: "pi pi-exclamation-triangle",
    rejectProps: { label: "Cancel", severity: "secondary", outlined: true },
    acceptProps: { label: "Delete", severity: "danger" },
    accept: async () => {
      try {
        await Service_User.deletePost(post.id);
        posts.value = posts.value.filter((p) => p.id !== post.id);
        toast.add({ severity: "success", summary: "Deleted", detail: `Deleted post #${post.id}`, life: 3000 });
      } catch (err) {
        toast.add({ severity: "error", summary: "Error", detail: "Delete failed", life: 3000 });
      }
    },
    reject: () => {
      toast.add({ severity: "info", summary: "Cancelled", detail: "Delete cancelled", life: 3000 });
    },
  });
};

// computed / watch
const userMap = computed(() => new Map(users.value.map((u) => [u.id, u])));

const postsWithUser = computed(() =>
  posts.value.map((p) => ({ ...p, user: userMap.value.get(p.userId) }))
);

// ค้นหาจาก title ในผลลัพธ์ที่โหลดมา (feature เสริม)
const filteredPosts = computed(() => {
  const k = keyword.value.trim().toLowerCase();
  return k
    ? postsWithUser.value.filter((p) => p.title.toLowerCase().includes(k))
    : postsWithUser.value;
});
</script>
