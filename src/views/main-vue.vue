<template>
  <h1>Main Vue View</h1>
  <input type="text" v-model="name" class="input-text" />
  <button @click="handleClick" class="btn-red">Click Me</button>
  <button @click="goToPalm" class="btn-blue">Go to Palm</button>
  <div>{{ message }}</div>
  <div>
    <InputNumber
      v-model="count"
      :invalid="count < 5"
      suffix=" %"
      @input="handleInput"
    ></InputNumber>
  </div>
  <div v-if="paramsMode == 'add'">
    <button @click="goToExample" class="btn-red">Go to example</button>
  </div>
  <div>
    <button @click="goToChart" class="btn-red">Go to chart</button>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

const message = ref("Hello world!");
const name = ref("");
const count = ref(0);

const paramsId = route.query.id;
const paramsMode = route.params.mode;

onMounted(() => {
  message.value = "Mounted! You can enter your name and click the button.";
  console.log("Route params:", paramsId);
  console.log("Route mode:", paramsMode);
});

const handleClick = () => {
  message.value = `Hello ${name.value}!`;
};

const handleInput = (value) => {
  console.log("Input value changed:", value.value);
};

const goToExample = () => {
  router.push({ name: "Example" });
};

const goToPalm = () => {
  router.push({ name: "Login" });
};
const goToChart = () => {
    router.push({ name: 'chart' });
};
</script>

<style></style>
