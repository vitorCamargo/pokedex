import type { Pokemon } from '@/types/pokemon'

const BASE_URL = 'https://pokeapi.co/api/v2'

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${BASE_URL}/${path}`, { signal })
  // fetch only rejects on network failure, so a 404 has to be checked by hand.
  if (!response.ok) throw new Error(`Request to ${path} failed (${response.status})`)
  return response.json()
}

export function getPokemon(id: number, signal?: AbortSignal) {
  return get<Pokemon>(`pokemon/${id}`, signal)
}
