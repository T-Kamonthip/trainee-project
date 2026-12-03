<script setup>
import { ref } from 'vue'
import NumberEntry from './NumberEntry.vue'
import NumberList from './NumberList.vue'

const evenNumbers = ref([])
const oddNumbers = ref([])

function addNumber(number) {
  if (number % 2 === 0) {
    evenNumbers.value.push(number)
  } else {
    oddNumbers.value.push(number)
  }
}
</script>

<template>
  <main class="number-page">
    <NumberEntry @submit-number="addNumber" />

    <div class="number-results">
      <NumberList msg="เลขคู่" :numbers="evenNumbers" />
      <NumberList msg="เลขคี่" :numbers="oddNumbers" />
    </div>
  </main>
</template>

<style scoped>
.number-page {
  padding: 14px clamp(12px, 1.8vw, 21px);
  font: 14px Arial, sans-serif;
}

.number-results {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  min-height: 376px;
  max-width: 1091px;
  margin-top: 24px;
  padding: 21px 0 25px;
  border: 5px solid #00a5e5;
  color: #007cae;
}

.number-results > :first-child {
  border-right: 5px solid #00a5e5;
}
</style>
