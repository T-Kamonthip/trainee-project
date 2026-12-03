<script setup>
import { ref } from 'vue'

const emit = defineEmits(['submit-number'])
const inputNumber = ref('')

function submitNumber() {
  emit('submit-number', inputNumber.value)
  inputNumber.value = ''
}
</script>

<template>
  <form class="number-form" @submit.prevent="submitNumber">
    <input
      v-model.number="inputNumber"
      type="number"
      min="1"
      max="100"
      step="1"
      required
      placeholder="กรอกตัวเลข 1-100"
      aria-label="กรอกตัวเลข 1 ถึง 100"
    />
    <button type="submit">ส่ง</button>
  </form>
</template>

<style scoped>
.number-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(64px, 23%, 153px);
  gap: 9px;
  max-width: 684px;
}

.number-form input,
.number-form button {
  box-sizing: border-box;
  min-width: 0;
  height: 73px;
  border: 5px solid #000;
  background: transparent;
  color: #000;
  font: inherit;
}

.number-form input {
  padding-inline: clamp(8px, 2vw, 21px);
}

.number-form input::placeholder {
  color: inherit;
  opacity: 1;
}

.number-form button {
  cursor: pointer;
}
</style>
