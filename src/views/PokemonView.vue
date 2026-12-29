<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import PokeballLoader from '@/components/PokeballLoader.vue'
import { useRequest } from '@/composables/useRequest'
import { getInk, TYPE_COLORS } from '@/constants/typeColors'
import { getPokemon } from '@/services/pokeapi'

const props = defineProps<{ id: number; form?: string }>()

const { data: pokemon, error, loading } = useRequest((signal) => getPokemon(props.id, signal))

const theme = computed(() => {
  const mainType = pokemon.value?.types[0]?.type.name
  if (!mainType) return undefined
  const background = TYPE_COLORS[mainType]
  return { background, color: getInk(background) }
})
</script>

<!-- Placeholder: shows the composable working. The real page comes in stage 5. -->
<template>
  <main :style="theme">
    <PokeballLoader v-if="loading" />
    <p v-else-if="error" role="alert">{{ error.message }}</p>
    <h1 v-else-if="pokemon">{{ pokemon.name }}</h1>
    <p v-if="form">Form: {{ form }}</p>

    <nav>
      <RouterLink :to="{ name: 'home' }">Home</RouterLink>
      <RouterLink :to="{ name: 'pokemon', params: { id: id + 1 } }">Next</RouterLink>
    </nav>
  </main>
</template>

<style scoped>
main {
  min-height: 100dvh;
  padding: 36px;
}

h1 {
  text-transform: capitalize;
}

nav {
  display: flex;
  gap: 16px;
}
</style>
