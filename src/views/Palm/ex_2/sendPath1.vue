<template>
  <button @click="goToDetail(3)">ดูรายละเอียดสินค้า</button><br />
  <button @click="goToProduct">ดูสินค้า</button><br />
  <button @click="goToLog">Log</button>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

// ส่งแบบ Params
const goToDetail = (id) => {
  router.push({ name: "sendPath2", params: { id: id } });
};

// ส่งแบบ Query
const goToProduct = () => {
  router.push({
    name: "sendPath2",
    query: { id: 3, name: "keyboard", price: 1500 },
  });
};

// ส่งแบบ State
const goToLog = () => {
  router.push({
    name: "sendPath2",
    state: { username: "admin", register: true },
  });
};
</script>
