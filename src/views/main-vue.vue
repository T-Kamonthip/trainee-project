<template>
  <h1>Main Vue View</h1>
  <input type="text" v-model="name" class="input-text" />
  <button @click="handleClick" class="btn-red">Click Me</button>
  <div>{{ message }}</div>
  <div>
    <InputNumber v-model="count" :invalid="count < 5" suffix=" %" @input="handleInput"></InputNumber>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const message = ref('Hello world!')
const name = ref("")
const count = ref(0)

onMounted(() => {
  message.value = 'Mounted! You can enter your name and click the button.'
})

const handleClick = () => {
  message.value = `Hello ${name.value}!`
}

const handleInput = (value) => {
  console.log('Input value changed:', value.value)
}

</script>

<style>
</style>