<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<!-- Placeholder: the real list comes in stage 3. -->
<template>
  <main>
    <h1>PokéDex</h1>
    <RouterLink :to="{ name: 'pokemon', params: { id: 1 } }">Open Bulbasaur</RouterLink>
  </main>
</template>

<style scoped>
main {
  padding: 36px;
}
</style>
