<template>
  <nav class="work-nav">
    <RouterLink :to="{ name: 'post_c' }" class="work-nav__link">Posts</RouterLink>
    <RouterLink :to="{ name: 'users_c' }" class="work-nav__link">Users</RouterLink>
  </nav>
</template>

<script setup>
import { RouterLink } from "vue-router";
</script>
