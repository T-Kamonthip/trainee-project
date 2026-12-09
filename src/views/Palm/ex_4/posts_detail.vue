<template>
  <main class="post-detail">
    <Button
      class="back-button"
      type="button"
      label="กลับหน้าโพสต์"
      icon="pi pi-arrow-left"
      @click="goBack"
    />
    <article v-if="post">
      <header class="post-author">
        <span class="author-avatar" aria-hidden="true"
          ><i class="pi pi-user"></i
        ></span>
        <div>
          <strong>{{ author?.name || `ผู้ใช้ ${post.userId}` }}</strong>
        </div>
      </header>
      <h1>{{ post.title }}</h1>
      <p class="post-body">{{ post.body }}</p>
      <button
        type="button"
        class="comments-toggle"
        :aria-expanded="commentsOpen"
        aria-controls="post-comments"
        @click="commentsOpen = !commentsOpen"
      >
        <i class="pi pi-comment" aria-hidden="true"></i>
        {{ commentsOpen ? "ซ่อนความคิดเห็น" : "ดูความคิดเห็น" }}
        <span v-if="comments">({{ comments.length }})</span>
        <i
          :class="['pi', commentsOpen ? 'pi-chevron-up' : 'pi-chevron-down']"
          aria-hidden="true"
        ></i>
      </button>
      <section
        v-show="commentsOpen"
        id="post-comments"
        class="comments"
        aria-label="ความคิดเห็น"
      >
        <p v-if="!comments" role="status">กำลังโหลดความคิดเห็น…</p>
        <p v-else-if="!comments.length">ยังไม่มีความคิดเห็น</p>
        <ul v-else>
          <li v-for="comment in comments" :key="comment.id">
            <small>{{ comment.email }}</small>
            <h3>{{ comment.name }}</h3>
            <p>{{ comment.body }}</p>
          </li>
        </ul>
      </section>
    </article>
  </main>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import {
  getAllUsers,
  getPostById,
  getPostComments,
} from "../../../services/User_p_Service";
import { useRouter } from "vue-router";

const props = defineProps({ id: { type: String, required: true } });
const post = ref(null);
const router = useRouter();
const comments = ref(null);
const commentsOpen = ref(false);
const users = ref([]);

onMounted(async () => {
  users.value = await getAllUsers();
});

async function loadPostDetail(id, previousId, onCleanup) {
  let current = true;
  onCleanup(() => {
    current = false;
  });

  post.value = null;
  comments.value = null;
  commentsOpen.value = false;

  const detail = await getPostById(id);
  if (!current) return;
  post.value = detail;

  const items = await getPostComments(id);
  if (current) comments.value = items;
}

const goBack = () => {
  router.push({ name: "Posts_p" });
};

const author = computed(() =>
  users.value.find((user) => user.id === post.value?.userId),
);

watch(() => props.id, loadPostDetail, { immediate: true });
</script>
