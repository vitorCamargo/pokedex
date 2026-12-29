<script setup lang="ts">
import PokeballIcon from './PokeballIcon.vue'

const { color = '#c9d1dc' } = defineProps<{ color?: string }>()
</script>

<template>
  <div class="loader" role="status" aria-label="Loading">
    <PokeballIcon class="ball" />
  </div>
</template>

<style scoped>
.loader {
  display: grid;
  place-items: center;
  color: v-bind(color);
}

.ball {
  width: 104px;
  animation: spin 1.1s cubic-bezier(0.5, 0.1, 0.5, 0.9) infinite;
}

@keyframes spin {
  to {
    rotate: 1turn;
  }
}

@keyframes pulse {
  to {
    opacity: 0.45;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ball {
    animation: pulse 0.8s infinite alternate;
  }
}
</style>
