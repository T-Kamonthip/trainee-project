<template>
  <div class="user-page">
    <div class="user-page__inner">
      <WorkNav />
      <div class="user-page__header">
        <h2 class="user-page__title">User Detail</h2>
        <span v-if="user" class="user-page__count">User #{{ user.id }}</span>
      </div>
      <div class="user-page__card post-form">
        <div v-if="loading" class="post-form__state">Loading...</div>
        <div v-else-if="!user" class="post-form__state">ไม่พบผู้ใช้</div>
        <div v-else class="post-form__body">
          <dl class="user-detail">
            <div><dt>Name</dt><dd>{{ user.name }}</dd></div>
            <div><dt>Username</dt><dd>{{ user.username }}</dd></div>
            <div><dt>Email</dt><dd>{{ user.email }}</dd></div>
            <div><dt>Phone</dt><dd>{{ user.phone }}</dd></div>
            <div><dt>Website</dt><dd>{{ user.website }}</dd></div>
            <div><dt>Company</dt><dd>{{ user.company?.name }} — {{ user.company?.catchPhrase }}</dd></div>
            <div>
              <dt>Address</dt>
              <dd>{{ user.address?.suite }} {{ user.address?.street }}, {{ user.address?.city }} {{ user.address?.zipcode }}</dd>
            </div>
          </dl>
          <div class="post-form__actions">
            <Button label="Back" icon="pi pi-arrow-left" severity="secondary" outlined @click="goBack" />
            <Button label="ดูโพสต์ทั้งหมด" icon="pi pi-list" @click="goPosts" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import WorkNav from "./WorkNav.vue";
import { Service_C_User } from "@/services/Service_C_User";

// ของที่ import มา
const route = useRoute();
const router = useRouter();

// ตัวแปรทั่วไป
const user = ref(null);
const loading = ref(false);

onMounted(async () => {
  loading.value = true;
  try {
    user.value = await Service_C_User.getUserById(route.params.id);
  } catch (err) {
    user.value = null;
  } finally {
    loading.value = false;
  }
});

// function ทั่วไป
const goBack = () => router.push({ name: "users_c" });
const goPosts = () => router.push({ name: "post_c", query: { userId: user.value.id } });
</script>
