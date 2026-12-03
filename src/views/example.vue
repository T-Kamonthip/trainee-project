<template>
  <h1>Another Example View</h1>
  <div v-if="color == 'red'">RED</div>
  <div v-else-if="color == 'blue'">BLUE</div>
  <div v-else>NOT RED OR BLUE</div>

  <div v-for="col in colors" :key="col.id">
    <div>{{ col.name }}</div>
  </div>

  <div style="margin-top: 20px;">
    <div v-for="col in newColors" :key="col.id">
      <div>{{ col.colorName }}</div>
    </div>
  </div>

  <button @click="count++">Increment Count</button>

  <div>
    <cardExample :msg="'Hello from Example View!'" :count="count" @update-color="handleUpdateColor" />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

import cardExample from "./card-example.vue";

const color = ref("red");

const colors = ref([
  { id: 1, name: "red" },
  { id: 2, name: "blue" },
  { id: 3, name: "green" },
  { id: 4, name: "yellow" },
  { id: 5, name: "purple" },
  { id: 6, name: "pink" },
]);

const handleUpdateColor = (newColor) => {
  color.value = newColor;
};

const newColors = ref([])
const filteredColors = ref([])

const count = ref(0)

onMounted(() => {
  newColors.value = colors.value.map((col) => {
    return {
      ...col,
      colorName: col.name.toUpperCase(),
    }
  })

  filteredColors.value = colors.value.filter((col) => col.name.startsWith("p"))


  console.log("newColors:", newColors.value)
  console.log("filteredColors:", filteredColors.value)
});
</script>

<style></style>
