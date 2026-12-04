<template>
  <h1>รายละเอียดสินค้าจาก Parms</h1>
  <p>รหัสสินค้า: {{ route.params.id }}</p>

  <h1>สินค้าจาก Query</h1>
  <p>ID: {{ route.query.id }}</p>
  <p>Name: {{ route.query.name }}</p>
  <p>Price: {{ route.query.price }}</p>

  <h1>ข้อมูลจาก State</h1>
  <p>Username: {{ data.username }}</p>
  <p>Register: {{ data.register }}</p>
</template>

<script setup>
import { useRoute } from "vue-router";

const route = useRoute();

const data = window.history.state;
</script>
