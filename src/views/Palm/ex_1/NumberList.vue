<script setup>
defineProps({
  msg: {
    type: String,
    required: true,
  },
  numbers: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section class="number-list">
    <h2>{{ msg }}</h2>
    <ul aria-live="polite">
      <li v-for="(number, index) in numbers" :key="index">{{ number }}</li>
    </ul>
  </section>
</template>

<style scoped>
.number-list {
  padding: 18px clamp(12px, 3.1vw, 35px);
}

.number-list h2 {
  margin: 0;
  font: inherit;
}

.number-list ul {
  display: grid;
  gap: 37px;
  margin: 42px 0 0;
  padding-left: 8px;
  list-style: none;
}
</style>
