<template>
    <Post_bar />
    <div class="header-card" style="display: flex;">
        <p>Users</p>
        <p>{{ filters.length }}</p>
        <InputText v-model="keyword" placeholder="ค้นหา ชื่อ / username / email" class="input-text" />
    </div>

    <div class="post-chart user-chart">
        <DataTable :value="filters" :loading="loading" paginator :rows="10">
            <Column header="ID">
                <template #body="{ data }">
                    {{ data.id }}
                </template>
            </Column>
            <Column header="Name">
                <template #body="{ data }">
                    {{ data.name }}
                </template>
            </Column>
            <Column header="Username">
                <template #body="{ data }">
                    {{ data.username }}
                </template>
            </Column>
            <Column header="Email">
                <template #body="{ data }">
                    {{ data.email }}
                </template>
            </Column>
            <Column header="Phone">
                <template #body="{ data }">
                    {{ data.phone }}
                </template>
            </Column>
            <Column header="Action">
                <template #body="{ data }">
                    <Button label="Detail" icon="pi pi-eye" size="small" severity="secondary" text @click="openDetail(data)" />
                </template>
            </Column>
        </DataTable>
    </div>

    <Dialog v-model:visible="showDetail" modal header="User Detail" :style="{ width: '46rem' }" class="post-dialog">
        <dl v-if="selectedUser" class="user-detail">
            <div><dt>Name</dt><dd>{{ selectedUser.name }}</dd></div>
            <div><dt>Username</dt><dd>{{ selectedUser.username }}</dd></div>
            <div><dt>Email</dt><dd>{{ selectedUser.email }}</dd></div>
            <div><dt>Phone</dt><dd>{{ selectedUser.phone }}</dd></div>
            <div><dt>Website</dt><dd>{{ selectedUser.website }}</dd></div>
            <div><dt>Company</dt><dd>{{ selectedUser.company?.name }}</dd></div>
            <div>
                <dt>Address</dt>
                <dd>{{ selectedUser.address?.suite }} {{ selectedUser.address?.street }}, {{ selectedUser.address?.city }} {{ selectedUser.address?.zipcode }}</dd>
            </div>
        </dl>

        <template #footer>
            <Button label="Close" severity="secondary" outlined @click="showDetail = false" />
        </template>
    </Dialog>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import Dialog from "primevue/dialog";
import Post_bar from '@/components/Post_bar.vue';
import { Post_c } from '../../../services/Post_c';

// ตัวแปรทั่วไป
const users = ref([]);
const keyword = ref("");
const loading = ref(false);
const showDetail = ref(false);
const selectedUser = ref(null);

onMounted(async () => {
    loading.value = true;
    try {
        users.value = await Post_c.getAllUser();
    } catch (err) {
        console.log(err);
    } finally {
        loading.value = false;
    }
});

// function ทั่วไป
const openDetail = (user) => {
    selectedUser.value = user;
    showDetail.value = true;
};

// computed / watch
const filters = computed(() => {
    const k = keyword.value.trim().toLowerCase();
    return k
        ? users.value.filter((u) =>
            [u.name, u.username, u.email].some((v) => v.toLowerCase().includes(k)))
        : users.value;
});
</script>
