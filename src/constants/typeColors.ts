import type { PokemonType } from '@/types/pokemon'

export const TYPE_COLORS: Record<PokemonType, string> = {
  normal: '#9399a5',
  fighting: '#c93f4c',
  flying: '#88adde',
  poison: '#9152b3',
  ground: '#b85f30',
  rock: '#c6bd8c',
  bug: '#99b83c',
  ghost: '#526bae',
  steel: '#4c7f97',
  fire: '#bb5244',
  water: '#3f7fc9',
  grass: '#2a8a4e',
  electric: '#f5d13e',
  psychic: '#f0808a',
  ice: '#71cec2',
  dragon: '#0763ad',
  dark: '#4a4858',
  fairy: '#ef8dde',
}

const DARK_INK = '#0c1d35'
const LIGHT_INK = '#ffffff'

/** Relative luminance (WCAG): 0 is black, 1 is white. */
function luminance(hex: string) {
  const channel = (start: number) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5)
}

/** Text colour for a `#rrggbb` background. */
export function getInk(background: string) {
  return luminance(background) > 0.27 ? DARK_INK : LIGHT_INK
}
