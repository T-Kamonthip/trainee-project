<template>
  <div>Component 1</div>
  <div>{{ msg }}</div>
  <div>{{ count }}</div>
  <button @click="$emit('update-color', 'blue')">Change Color to Blue</button>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  msg: {
    type: String,
    default: "Default message from cardExample component",
  },
  count: {
    type: Number,
    default: 0,
  },
});

const emit = defineEmits(["update-color"]);

watch(
  () => props.count,
  (newCount) => {
    console.log("Count changed to:", newCount);
  }
);
</script>

<style></style>
