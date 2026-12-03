<template>
  <main class="route-lab">
    <header class="route-lab__header">
      <RouterLink :to="{ name: 'PalmSendPath1' }">← กลับหน้าส่งข้อมูล</RouterLink>
      <h1>ข้อมูลที่ได้รับ</h1>
      <p>ดู URL และค่าที่ Vue Router ได้รับจากแต่ละช่องทาง</p>
      <code class="route-lab__path">{{ route.fullPath }}</code>
    </header>

    <div class="route-lab__grid">
      <section v-for="group in received" :key="group.source" class="route-lab__card">
        <h2><code>{{ group.source }}</code></h2>
        <pre v-if="group.data">{{ JSON.stringify(group.data, null, 2) }}</pre>
        <p v-else>รอบนี้ไม่มีข้อมูล</p>
      </section>
    </div>

    <form class="route-lab__card route-lab__return" @submit.prevent="sendReply">
      <h2>ส่งข้อมูลกลับ</h2>
      <p>หน้าส่งจะรับข้อความนี้จาก <code>route.query.reply</code></p>
      <label>
        ข้อความตอบกลับ
        <input v-model.trim="reply" required />
      </label>
      <button type="submit">ส่งข้อความกลับหน้าส่ง</button>
    </form>
  </main>
</template>

<script setup>
import { computed, ref } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import "./sendPath.css";

const route = useRoute();
const router = useRouter();

const reply = ref("ได้รับข้อมูลแล้ว");

function sendReply() {
  return router.push({ name: "PalmSendPath1", query: { reply: reply.value } });
}

const received = computed(() => [
  {
    source: "route.params",
    data: route.params.id ? route.params : null,
  },
  {
    source: "route.query",
    data: Object.keys(route.query).length ? route.query : null,
  },
  {
    source: "history.state.palmOrder",
    data: router.options.history.state?.palmOrder ?? null,
  },
]);
</script>
