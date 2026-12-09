<template>
  <Toast />
  <div class="user-page">
    <div class="user-page__inner">
      <WorkNav />
      <div class="user-page__header">
        <h2 class="user-page__title">{{ heading }}</h2>
        <span v-if="mode !== 'create' && form.id" class="user-page__count">Post #{{ form.id }}</span>
      </div>

      <div class="user-page__card post-form">
        <div v-if="loading" class="post-form__state">Loading...</div>
        <div v-else-if="notFound" class="post-form__state">ไม่พบโพสต์นี้</div>
        <form v-else class="post-form__body" @submit.prevent="save">
          <label class="post-form__field">
            <span>Author</span>
            <Select
              v-model="form.userId"
              :options="users"
              optionLabel="name"
              optionValue="id"
              placeholder="เลือกผู้เขียน"
              :disabled="readonly"
            />
          </label>
          <label class="post-form__field">
            <span>Title</span>
            <InputText v-model="form.title" :readonly="readonly" placeholder="Title" />
          </label>
          <label class="post-form__field">
            <span>Body</span>
            <Textarea v-model="form.body" :readonly="readonly" rows="6" autoResize placeholder="Body" />
          </label>

          <div class="post-form__actions">
            <Button type="button" label="Back" icon="pi pi-arrow-left" severity="secondary" outlined @click="goBack" />
            <Button
              v-if="mode === 'view'"
              type="button"
              label="Edit"
              icon="pi pi-pen-to-square"
              @click="goEdit"
            />
            <Button
              v-else
              type="submit"
              :label="mode === 'create' ? 'Create' : 'Save'"
              icon="pi pi-check"
              :loading="saving"
              :disabled="!valid"
            />
          </div>
        </form>
      </div>

      <div v-if="mode !== 'create' && !notFound" class="user-page__card post-comments">
        <h3 class="post-comments__title">Comments ({{ comments.length }})</h3>
        <div v-if="commentsLoading" class="post-form__state">Loading comments...</div>
        <ul v-else class="post-comments__list">
          <li v-for="c in comments" :key="c.id" class="post-comments__item">
            <div class="post-comments__head">
              <strong>{{ c.name }}</strong>
              <span>{{ c.email }}</span>
            </div>
            <p>{{ c.body }}</p>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import Toast from "primevue/toast";
import Textarea from "primevue/textarea";
import { useToast } from "primevue/usetoast";
import WorkNav from "./WorkNav.vue";
import { Service_User } from "@/services/Service_User";

// Props: mode "view" (อ่านอย่างเดียว) | "edit" (แก้ไข) | "create" (สร้างใหม่)
const props = defineProps({ mode: { type: String, default: "view" } });

// ของที่ import มา
const router = useRouter();
const route = useRoute();
const toast = useToast();

// ตัวแปรทั่วไป
const users = ref([]);
const comments = ref([]);
const form = ref({ id: null, userId: null, title: "", body: "" });
const loading = ref(false);
const commentsLoading = ref(false);
const saving = ref(false);
const notFound = ref(false);

onMounted(async () => {
  loading.value = true;
  try {
    users.value = await Service_User.getAllUsers();
    if (props.mode !== "create") {
      form.value = await Service_User.getPostById(postId.value);
      loadComments();
    }
  } catch (err) {
    notFound.value = props.mode !== "create";
  } finally {
    loading.value = false;
  }
});

// function ทั่วไป
const goBack = () => router.push({ name: "post_c" });

const goEdit = () => router.push({ name: "edit_c", params: { id: postId.value } });

const loadComments = async () => {
  commentsLoading.value = true;
  try {
    comments.value = await Service_User.getCommentsByPost(postId.value);
  } finally {
    commentsLoading.value = false;
  }
};

const save = async () => {
  if (readonly.value || !valid.value) return;
  saving.value = true;
  try {
    const payload = {
      userId: form.value.userId,
      title: form.value.title.trim(),
      body: form.value.body.trim(),
    };
    if (props.mode === "create") {
      const created = await Service_User.createPost(payload);
      toast.add({ severity: "success", summary: "Created", detail: `Created post #${created.id}`, life: 2000 });
    } else {
      await Service_User.updatePost(postId.value, payload);
      toast.add({ severity: "success", summary: "Saved", detail: `Updated post #${postId.value}`, life: 2000 });
    }
    setTimeout(goBack, 800);
  } catch (err) {
    toast.add({ severity: "error", summary: "Error", detail: "Save failed", life: 3000 });
  } finally {
    saving.value = false;
  }
};

// computed / watch
const postId = computed(() => route.params.id);
const readonly = computed(() => props.mode === "view");
const heading = computed(
  () => ({ view: "View Post", edit: "Edit Post", create: "Create Post" })[props.mode]
);
const valid = computed(
  () => form.value.userId && form.value.title.trim() && form.value.body.trim()
);
</script>
