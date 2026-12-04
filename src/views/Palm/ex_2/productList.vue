<template>
  <div v-for="product in products" :key="product.id">
    <li>{{ product.name }}</li>
    <button @click="goToDetail(product.id)">รายละเอียดสินค้า</button>
    <hr />
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const products = [
  { id: 1001, name: "Gaming Keyboard", price: 1500 },
  { id: 1002, name: "Gaming Mouse", price: 890 },
  { id: 1003, name: "Gaming Headset", price: 2490 },
];

const goToDetail = (id) => {
  router.push({ name: "ProductDetail", params: { id: id } });
};
</script>

<style></style>
