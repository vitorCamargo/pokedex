<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<!-- Placeholder: the real page comes in stage 2. -->
<template>
  <main>
    <h1>404</h1>
    <RouterLink :to="{ name: 'home' }">Back to home</RouterLink>
  </main>
</template>

<style scoped>
main {
  padding: 36px;
}
</style>
