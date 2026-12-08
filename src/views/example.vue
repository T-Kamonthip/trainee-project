<template>
  <h1>Another Example View</h1>
  <div v-if="color == 'red'">RED</div>
  <div v-else-if="color == 'blue'">BLUE</div>
  <div v-else>NOT RED OR BLUE</div>

  <div v-for="col in colors" :key="col.id">
    <div>{{ col.name }}</div>
  </div>

  <div style="margin-top: 20px">
    <div v-for="col in newColors" :key="col.id">
      <div>{{ col.colorName }}</div>
    </div>
  </div>

  <button @click="count++">Increment Count</button>

  <div>
    <cardExample
      :msg="'Hello from Example View!'"
      :count="count"
      @update-color="handleUpdateColor"
    />
  </div>

  <div style="margin-top: 20px">
    <Button @click="goTo()">Go to Main</Button>
  </div>

  <div>
    <DataTable :value="items">
      <Column header="หัวข้อโพสต์">
        <template #body="{ data }">
          <span class="font-medium">{{ data.title }} ({{ data.userId }})</span>
        </template>
      </Column>
      <Column field="body" header="เนื้อหา"></Column>
    </DataTable>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";

import cardExample from "./card-example.vue";

const router = useRouter();

const color = ref("red");

const colors = ref([
  { id: 1, name: "red" },
  { id: 2, name: "blue" },
  { id: 3, name: "green" },
  { id: 4, name: "yellow" },
  { id: 5, name: "purple" },
  { id: 6, name: "pink" },
]);

const newColors = ref([]);
const filteredColors = ref([]);

const count = ref(0);
const items = ref([]);
const id = ref(1);

onMounted(() => {
  newColors.value = colors.value.map((col) => {
    return {
      ...col,
      colorName: col.name.toUpperCase(),
    };
  });

  filteredColors.value = colors.value.filter((col) => col.name.startsWith("p"));

  axios
    .get(`https://jsonplaceholder.typicode.com/posts?userId=${id.value}`)
    .then((res) => {
      console.log("API Response:", res.data);
      items.value = res.data.map((m) => {
        return {
          ...m,
        };
      });
    })
    .catch((err) => {
      console.error("API Error:", err);
      items.value = [];
    });

  axios
    .post("https://jsonplaceholder.typicode.com/posts", {
      title: "My Post",
      body: "This is the content of my post.",
      userId: id.value,
    })
    .then((res) => {
      console.log("POST Response:", res.data);
    })
    .catch((err) => {
      console.error("POST Error:", err);
    });

  console.log("newColors:", newColors.value);
  console.log("filteredColors:", filteredColors.value);
});

const handleUpdateColor = (newColor) => {
  color.value = newColor;
};

const goTo = () => {
  router.push({
    name: "HomeEx",
    query: { id: 123, color: "red" },
    params: { mode: "add" },
  });
};

// watch, computed
</script>

<style></style>
