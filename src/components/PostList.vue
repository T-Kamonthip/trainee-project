<template>
  <div class="post-list">
    <h1>Post List</h1>
    <input type="text" v-model="keyword" />
    <Select
      v-model="selectCategory"
      :options="categories"
      placeholder="ทุกหมวดหมู่"
      showClear
    ></Select>
    <Select
      v-model="selectPriceRange"
      :options="priceRanges"
      optionLabel="label"
      placeholder="ทุกช่วงราคา"
      showClear
    ></Select>

    <div v-if="loading">loading...</div>
    <div v-if="error">{{ error }}</div>
    <table border="1" v-if="!loading && !error">
      <thead>
        <tr>
          <th>Name</th>
          <th>Category</th>
          <th scope="col" :aria-sort="priceSort">
            <button type="button" @click="togglePriceSort">
              Price
              <i
                class="pi"
                :class="priceSortIcons[priceSort]"
                aria-hidden="true"
              ></i>
            </button>
          </th>
          <th>Stock</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="post in sortedPosts" :key="post.id">
          <td>{{ post.name }}</td>
          <td>{{ post.category }}</td>
          <td>{{ post.price }} บาท</td>
          <td v-if="post.stock !== 0">{{ post.stock }}</td>
          <td v-else>สินค้าหมด</td>
          <td>
            <img :src="post.image" :alt="post.name" width="100" height="50" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import axios from "axios";

const posts = ref([]);
const loading = ref(true);
const error = ref("");
const keyword = ref("");
const selectCategory = ref(null);
const selectPriceRange = ref(null);
const priceSort = ref("none");
const priceSortIcons = {
  none: "pi-sort-alt",
  ascending: "pi-sort-amount-up",
  descending: "pi-sort-amount-down",
};

function togglePriceSort() {
  priceSort.value =
    priceSort.value === "ascending" ? "descending" : "ascending";
}

const priceRanges = [
  { label: "ต่ำกว่า 1,000 บาท", min: 0, max: 1000 },
  { label: "1,000 ถึงต่ำกว่า 3,000 บาท", min: 1000, max: 3000 },
  { label: "ตั้งแต่ 3,000 บาทขึ้นไป", min: 3000, max: Infinity },
];

onMounted(async () => {
  try {
    const response = await axios.get("/data.json");
    posts.value = response.data;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

const filteredPosts = computed(() => {
  const search = keyword.value.trim().toLowerCase();
  return posts.value.filter((post) => {
    const matchesName = post.name.toLowerCase().includes(search);
    const matchesCategory =
      !selectCategory.value || post.category === selectCategory.value;

    const range = selectPriceRange.value;
    const matchesPrice =
      !range || (post.price >= range.min && post.price < range.max);

    return matchesName && matchesCategory && matchesPrice;
  });
});

const sortedPosts = computed(() => {
  if (priceSort.value === "none") return filteredPosts.value;

  return [...filteredPosts.value].sort((a, b) =>
    priceSort.value === "ascending" ? a.price - b.price : b.price - a.price,
  );
});

const categories = computed(() => [
  ...new Set(posts.value.map((post) => post.category)),
]);
</script>

<style></style>
