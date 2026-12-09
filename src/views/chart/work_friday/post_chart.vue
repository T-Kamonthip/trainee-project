<template>
    <Post_bar />
        <Toast />
        <ConfirmDialog />

    <Dialog v-model:visible="showForm" modal :header="formTitle" :style="{ width: '46rem' }" class="post-dialog">
        <div class="post-form">
            <label>Author</label>
            <Select v-model="form.userId" :options="users" optionLabel="name" optionValue="id"
                placeholder="เลือกผู้เขียน" :disabled="isView" />

            <label>Title</label>
            <InputText v-model="form.title" :readonly="isView" />

            <label>Body</label>
            <Textarea v-model="form.body" :readonly="isView" rows="4" autoResize />
        </div>

        <!-- comment ของโพสต์ (view / edit) -->
        <div v-if="mode !== 'create'" class="post-comments">
            <h4>Comments ({{ comments.length }})</h4>
            <p v-if="commentsLoading" class="post-comments__state">Loading comments...</p>
            <p v-else-if="!comments.length" class="post-comments__state">ไม่มี comment</p>
            <ul v-else>
                <li v-for="c in comments" :key="c.id">
                    <div class="post-comments__head">
                        <strong>{{ c.name }}</strong>
                        <span>{{ c.email }}</span>
                    </div>
                    <p>{{ c.body }}</p>
                </li>
            </ul>
        </div>

        <template #footer>
            <Button label="Close" severity="secondary" outlined @click="showForm = false" />
            <Button v-if="!isView" :label="mode === 'create' ? 'Create' : 'Save'" :disabled="!formValid" @click="saveForm" />
        </template>
    </Dialog>
    <div  class ="header-card" style="display: flex;">
        <p>Posts</p>
        <p> {{ filters.length }} </p>
        <Select
            v-model="selectedUserName"
            :options="users"
            optionLabel="name"
            optionValue="name"
            placeholder="ทุกคน"
            showClear
            class="user-select"
        />
     <Button label="Search"  size="small" severity="danger" text @click="Search" />
     <button type="button" class="btn-create" @click="openForm('create')"><i class="pi pi-plus"></i> Create</button>
    </div>
   
    <div class="post-chart">
  <DataTable :value="filters" paginator :rows="10">
    <Column header="ID">
        <template #body ="{ data }">
            {{ data.id }}
        </template>
    </Column>
    <Column header="Name">
        <template #body ="{ data }">
            {{ data.username }}
        </template>
    </Column>
    <Column header="Title">
        <template #body ="{ data }">
            <div class="clamp-1" :title="data.title">{{ data.title }}</div>
        </template>
    </Column>
    <Column header="Body">
        <template #body ="{ data }">
            <div class="clamp-1" :title="data.body">{{ data.body }}</div>
        </template>
    </Column>
    <Column header="Action">
        <template #body ="{ data }">
            <Button label="View" icon="pi pi-eye" size="small" severity="secondary" text @click="openForm('view', data)" />
            <Button label="Edit" icon="pi pi-pen-to-square" size="small" severity="contrast" text @click="openForm('edit', data)" />
            <Button label="Delete" icon="pi pi-trash" size="small" severity="danger" text @click="deletePost(data)" />
        </template>
    </Column>
  </DataTable>
</div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useConfirm } from "primevue/useconfirm";
import { useToast } from "primevue/usetoast";
import Dialog from "primevue/dialog";
import Textarea from "primevue/textarea";
import Post_bar from '@/components/Post_bar.vue';
import { Post_c } from '../../../services/Post_c';

// ของที่ import มา
const comfirm = useConfirm();
const toast = useToast();

// ตัวแปรทั่วไป
const users = ref([]);
const posts = ref([]);
const selectedUserName = ref(null);
const appliedUserName = ref(null);
const loading = ref(false);
const showForm = ref(false);
const mode = ref("create");   // "create" | "edit" | "view"
const form = ref({ id: null, userId: null, title: "", body: "" });
const comments = ref([]);
const commentsLoading = ref(false);

onMounted(async () => {
    loading.value = true;
    try {
        users.value = await Post_c.getAllUser();
        posts.value = await Post_c.getAllPost();
    } catch (err) {
        console.log(err);
    } finally {
        loading.value = false;
    }
});

// function ทั่วไป
const Search = () => {
    appliedUserName.value = selectedUserName.value;
};

// เปิด modal: create (ฟอร์มว่าง) / view, edit (ใส่ข้อมูลของโพสต์ที่เลือก)
const openForm = (m, post) => {
    mode.value = m;
    form.value = post
        ? { id: post.id, userId: post.userId, title: post.title, body: post.body }
        : { id: null, userId: null, title: "", body: "" };
    showForm.value = true;

    // view / edit -> โหลด comment ของโพสต์นั้น
    comments.value = [];
    if (m !== "create") loadComments(post.id);
};

// โพสต์ที่สร้างเอง (id > 100) ไม่มีใน API จึงไม่มี comment
const loadComments = async (postId) => {
    if (postId > 100) return;
    commentsLoading.value = true;
    try {
        comments.value = await Post_c.getCommentsByPost(postId);
    } catch (err) {
        console.log(err);
    } finally {
        commentsLoading.value = false;
    }
};

// create / edit
const saveForm = async () => {
    try {
        if (mode.value === "create") {
            await Post_c.createPost(form.value);
            
            const nextId = Math.max(0, ...posts.value.map((p) => p.id)) + 1;
            posts.value.push({ ...form.value, id: nextId });
            toast.add({ severity: "success", summary: "Created", detail: "Created post", life: 3000 });
        } else {
            await Post_c.updatePost(form.value.id, form.value);
            posts.value = posts.value.map((p) => (p.id === form.value.id ? { ...p, ...form.value } : p));
            toast.add({ severity: "success", summary: "Saved", detail: `Updated post #${form.value.id}`, life: 3000 });
        }
        showForm.value = false;
    } catch (err) {
        toast.add({ severity: "error", summary: "Error", detail: "Save failed", life: 3000 });
    }
};

// delete
const deletePost = (post) => {
    comfirm.require({
        header: "Confirm Delete",
        message: `คุณต้องการที่จะลบโพสต์นี้ใช่ไหม`,
        icon: "pi pi-exclamation-triangle",
        rejectProps: { label: "Cancel", severity: "secondary", outlined: true },
        acceptProps: { label: "Delete", severity: "danger" },
        accept: async () => {
            try {
                
                if (post.id <= 100) await Post_c.deletePost(post.id);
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
const postandusers = computed(() =>
    posts.value.map((p) => ({
        ...p,
        username: users.value.find((u) => u.id === p.userId)?.name,
    }))
);

const filters = computed(() =>
    postandusers.value.filter(
        (p) => !appliedUserName.value || p.username === appliedUserName.value
    )
);

const isView = computed(() => mode.value === "view");

const formTitle = computed(
    () => ({ create: "Create Post", edit: "Edit Post", view: "View Post" })[mode.value]
);

const formValid = computed(
    () => form.value.userId && form.value.title.trim() && form.value.body.trim()
);

// ก
watch(selectedUserName, (name) => {
    if (name === null) appliedUserName.value = null;
});
</script>

<style>

</style>