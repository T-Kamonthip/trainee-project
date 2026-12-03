<template>
  <div>
    <input v-model.number="number" type="number" placeholder="กรอกตัวเลข" />

    <button @click="sendNumber">ส่ง</button>

    <cardExample :numbers="numbers" @update-message="handleMessage" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import cardExample from "./number_child.vue";

const number = ref("");
const numbers = ref([]);

const sendNumber = () => {
  numbers.value.push(number.value);
  number.value = "";
};

const handleMessage = (message) => {
  console.log(message);
};
</script>
