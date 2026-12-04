<template>
  <div class="box">
    <div class="col">
      <h3>เลขคู่</h3>
      <p v-for="(n, i) in evens" :key="i">{{ n }}</p>
    </div>
    <div class="col col-odd">
      <h3>เลขคี่</h3>
      <p v-for="(n, i) in odds" :key="i">{{ n }}</p>
    </div>
  </div>
</template>

<script setup>
// ---------- import ----------
import { computed } from 'vue'

// ---------- Props ----------
const props = defineProps(['numbers'])

// ---------- computed ----------
const evens = computed(() => props.numbers.filter((n) => n % 2 === 0))
const odds = computed(() => props.numbers.filter((n) => n % 2 !== 0))
</script>


