<template>
  <div>
    <h1>รายละเอียดสินค้า</h1>
    <div v-if="product">
      <p>รหัสสินค้า: {{ product.id }}</p>
      <p>ชื่อสินค้า: {{ product.name }}</p>
      <p>ราคา: {{ product.price }} บาท</p>
    </div>

    <button @click="goBack">กลับหน้ารายการสินค้า</button>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const products = [
  { id: 1001, name: "Gaming Keyboard", price: 1500 },
  { id: 1002, name: "Gaming Mouse", price: 890 },
  { id: 1003, name: "Gaming Headset", price: 2490 },
];

const product = computed(() => {
  return products.find((item) => item.id === Number(route.params.id));
});

const goBack = () => {
  router.push({ name: "ProductList" });
};
</script>
