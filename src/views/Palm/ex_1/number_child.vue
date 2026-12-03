<template>
  <div class="container">
    <div class="even">
      <h3>เลขคู่</h3>

      <div v-for="(num, index) in evenNumbers" :key="index">
        {{ num }}
      </div>
    </div>

    <div class="odd">
      <h3>เลขคี่</h3>

      <div v-for="(num, index) in oddNumbers" :key="index">
        {{ num }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, watch } from "vue";

const props = defineProps({
  numbers: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["update-message"]);

const evenNumbers = computed(() => {
  return props.numbers.filter((num) => num % 2 === 0);
});

const oddNumbers = computed(() => {
  return props.numbers.filter((num) => num % 2 !== 0);
});

watch(
  () => props.numbers.length,
  () => {
    emit("update-message", "เพิ่มตัวเลขสำเร็จ");
  },
);
</script>
