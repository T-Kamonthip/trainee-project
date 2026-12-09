<template>
  <nav class="post-bar">
    <RouterLink :to="{ name: 'allpost' }" class="post-bar__link">
      <i class="pi pi-file-edit"></i> Posts
    </RouterLink>
    <RouterLink :to="{ name: 'alluser' }" class="post-bar__link">
      <i class="pi pi-users"></i> Users
    </RouterLink>
  </nav>
</template>

<script setup>
import { RouterLink } from "vue-router";
</script>
