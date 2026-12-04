<template>
  <p class="total">{{ total }}</p>
  <button class="btn-swap" @click="emit('swap')">⇄ สลับเลข</button>
</template>

<script setup>
// ---------- import ----------
import { computed } from 'vue'

// ---------- Props ----------
const props = defineProps({
  number1: { type: Number, default: null },
  number2: { type: Number, default: null },
})

// ---------- Emit ----------
const emit = defineEmits(['swap'])

// ---------- computed ----------
const total = computed(() => (props.number1 || 0) + (props.number2 || 0))
</script>

<style scoped>
.total {
  font-size: 5rem;
  margin: 0;
}

.btn-swap {
  font-size: 1.5rem;
  padding: 8px 24px;
  cursor: pointer;
}
</style>
