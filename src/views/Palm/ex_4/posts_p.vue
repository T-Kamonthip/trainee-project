<template>
  <main class="directory">
    <div class="directory-toolbar">
      <Button
        @click="router.push({ name: 'User_p' })"
        class="add-user"
        type="button"
        label="ดูสมาชิกทั้งหมด"
        icon="pi pi-users"
      />
      <Button
        @click="goToAdd"
        class="add-user"
        type="button"
        icon="pi pi-plus"
        label="เพิ่มโพส"
      />
    </div>
    <section class="directory-card" aria-labelledby="directory-title">
      <header class="directory-header">
        <span class="directory-icon" aria-hidden="true"
          ><i class="pi pi-file"></i
        ></span>
        <h1 id="directory-title">โพสต์ทั้งหมด</h1>
        <Select
          class="user-search post-author-select"
          overlayClass="post-author-options"
          v-model="selectedUserId"
          :options="users"
          optionLabel="name"
          optionValue="id"
          filter
          filterMatchMode="contains"
          showClear
          resetFilterOnClear
          placeholder="เลือกผู้ใช้"
          aria-label="เลือกผู้ใช้เพื่อดูโพส"
        />
        <span v-if="posts.length" class="user-count"
          >{{ filteredPosts.length }} โพส</span
        >
      </header>
      <p v-if="deleteError" role="alert">{{ deleteError }}</p>
      <DataTable :value="filteredPosts" paginator :rows="15" dataKey="id">
        <template #empty>{{
          error || (selectedUserId != null ? "ผู้ใช้นี้ยังไม่มีโพส" : "")
        }}</template>
        <Column field="title" header="หัวเรื่อง" bodyClass="posts-name" />
        <Column header="Actions">
          <template #body="{ data }">
            <div class="row-actions">
              <ButtonText
                type="button"
                label="View"
                icon="pi pi-eye"
                text
                @click="
                  router.push({ name: 'PostDetails', params: { id: data.id } })
                "
              />
              <ButtonText
                type="button"
                label="Edit"
                icon="pi pi-pencil"
                text
                @click="
                  router.push({ name: 'EditPost_p', params: { id: data.id } })
                "
              />
              <ButtonText
                type="button"
                label="Delete"
                icon="pi pi-trash"
                severity="danger"
                :loading="deletingIds.has(data.id)"
                :disabled="deletingIds.has(data.id)"
                @click="confirmDelete(data)"
                text
              />
            </div>
          </template>
        </Column>
      </DataTable>
    </section>
    <ConfirmDialog group="delete-post" class="post-delete-dialog" />
    <Toast group="post-actions" class="post-actions-toast" />
    <RouterView v-slot="{ Component, route }">
      <component
        :is="Component"
        :key="route.path"
        v-if="Component"
        :users="users"
        v-bind="route.name === 'Add' ? { initialUserId: selectedUserId } : {}"
        @saved="onPostSaved($event, route.name)"
        @cancel="closeEditor"
      />
    </RouterView>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useConfirm } from "primevue/useconfirm";
import Toast from "primevue/toast";
import { useToast } from "primevue/usetoast";
import {
  deletePosts,
  getAllPosts,
  getAllUsers,
} from "../../../services/User_p_Service";

const posts = ref([]);
const error = ref("");
const deletingIds = ref(new Set());
const deleteError = ref("");
const users = ref([]);
const selectedUserId = ref(null);
const router = useRouter();
const confirm = useConfirm();
const toast = useToast();

onMounted(async () => {
  try {
    [posts.value, users.value] = await Promise.all([
      getAllPosts(),
      getAllUsers(),
    ]);
  } catch (err) {
    error.value = err.message;
  }
});

function confirmDelete(post) {
  confirm.require({
    group: "delete-post",
    header: "ยืนยันการลบโพสต์",
    message: `ต้องการลบโพสต์ “${post.title}” ใช่ไหม?`,
    rejectLabel: "ยกเลิก",
    rejectProps: { severity: "secondary" },
    acceptLabel: "ยืนยันการลบ",
    acceptProps: { severity: "danger" },
    defaultFocus: "reject",
    accept: () => removePost(post.id),
  });
}

async function removePost(id) {
  if (deletingIds.value.has(id)) return;
  deletingIds.value.add(id);
  deleteError.value = "";
  try {
    await deletePosts(id);
    posts.value = posts.value.filter((post) => post.id !== id);
    toast.add({
      group: "post-actions",
      severity: "success",
      summary: "ลบโพสต์สำเร็จ",
      life: 3000,
    });
  } catch {
    deleteError.value = "ลบโพสต์ไม่สำเร็จ กรุณาลองอีกครั้ง";
  } finally {
    deletingIds.value.delete(id);
  }
}

function closeEditor() {
  router.replace({ name: "Posts_p" });
}

function onPostSaved(post, routeName) {
  const index = posts.value.findIndex((item) => item.id === post.id);
  if (index === -1) posts.value.unshift(post);
  else posts.value.splice(index, 1, post);

  if (selectedUserId.value != null) {
    selectedUserId.value = post.userId;
  }
  closeEditor();
  toast.add({
    group: "post-actions",
    severity: "success",
    summary: routeName === "Add" ? "สร้างโพสต์สำเร็จ" : "บันทึกการแก้ไขสำเร็จ",
    life: 3000,
  });
}

const goToAdd = () => {
  router.push({ name: "Add" });
};

// กรองชื่อผู้ใช้ที่โพส
const filteredPosts = computed(() => {
  if (selectedUserId.value == null) return posts.value;
  return posts.value.filter((post) => post.userId === selectedUserId.value);
});
</script>
