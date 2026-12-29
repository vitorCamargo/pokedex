<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { NOT_FOUND_POKEMON } from '@/constants/notFoundPokemon'
import { getArtworkUrl } from '@/services/artwork'

// Picks one Pokémon instead of a random one. Only used to review the positions.
const props = defineProps<{ pokemonId?: number }>()

// Drawn once, outside `computed`, so the Pokémon never changes while the page is open.
const randomIndex = Math.floor(Math.random() * NOT_FOUND_POKEMON.length)

const pokemon = computed(
  () =>
    NOT_FOUND_POKEMON.find(({ id }) => id === props.pokemonId) ?? NOT_FOUND_POKEMON[randomIndex]!,
)

const artworkStyle = computed(() => {
  const { x, y, scale } = pokemon.value
  return { transform: `translate(${x}%, ${y}%) scale(${scale})` }
})
</script>

<template>
  <main :style="{ background: pokemon.color }">
    <div class="number" role="img" aria-label="404">
      <span>4</span>
      <img :src="getArtworkUrl(pokemon.id)" :style="artworkStyle" alt="" />
      <span class="front">4</span>
    </div>
    <h1>{{ pokemon.phrase }}</h1>
    <p>This page does not exist.</p>
    <RouterLink class="button" :to="{ name: 'home' }" :style="{ color: pokemon.color }">
      Back to the Pokédex
    </RouterLink>
  </main>
</template>

<style scoped>
main {
  min-height: 100dvh;
  display: grid;
  place-content: center;
  justify-items: center;
  padding: 20px 20px 70px;
  overflow: hidden;
  text-align: center;
  color: #fff;
}

.number {
  display: flex;
  align-items: center;
  justify-content: center;
  font: 900 clamp(110px, 25vw, 360px) / 0.8 var(--font-title);
  /* Raleway uses old-style figures by default, which sit below the line. */
  font-variant-numeric: lining-nums;
}

/* Layers: first 4, Pokémon, second 4. */
.number img {
  position: relative;
  z-index: 1;
  width: clamp(130px, 29vw, 420px);
  aspect-ratio: 1;
  margin: 0 -3.2vw;
  object-fit: contain;
  filter: drop-shadow(0 14px 12px #0004);
}

.front {
  position: relative;
  z-index: 2;
}

h1 {
  margin-top: 26px;
  font-size: clamp(26px, 3.4vw, 46px);
  letter-spacing: -0.02em;
}

p {
  margin: 10px 0 22px;
  font-size: 18px;
}

.button {
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: 700;
  text-decoration: none;
  background: #fff;
}

.button:focus-visible {
  outline-color: #fff;
}
</style>
