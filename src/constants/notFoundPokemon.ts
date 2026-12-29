export interface NotFoundPokemon {
  id: number
  phrase: string
  color: string
  /** Offset in % of the image size. Positive moves right. */
  x: number
  /** Offset in % of the image size. Positive moves down. */
  y: number
  scale: number
}

export const NOT_FOUND_POKEMON: NotFoundPokemon[] = [
  { id: 143, phrase: 'A wild Snorlax is asleep on this page', color: '#1d5a6c', x: -0.8, y: 0, scale: 1 },
  { id: 100, phrase: 'A wild Voltorb blew this page up', color: '#8f2327', x: 0.7, y: 0, scale: 0.94 },
  { id: 39, phrase: 'A wild Jigglypuff sang and this page fell asleep', color: '#a8487a', x: 1.4, y: 0, scale: 0.97 },
  { id: 363, phrase: 'A wild Spheal rolled away with this page', color: '#2f5f9e', x: 8.1, y: 0, scale: 1 },
  { id: 101, phrase: 'This page looked like a Poké Ball. It was an Electrode', color: '#33415c', x: 0, y: 0, scale: 0.92 },
  { id: 54, phrase: 'Even Psyduck is confused about this page', color: '#2f6f8f', x: -0.7, y: 0, scale: 0.92 },
  { id: 63, phrase: 'A wild Abra teleported this page away', color: '#6a4a86', x: -2.8, y: 0, scale: 1 },
  { id: 316, phrase: 'A wild Gulpin swallowed this page whole', color: '#3f6b45', x: -0.3, y: 0, scale: 1 },
  { id: 132, phrase: 'This page was a Ditto all along', color: '#70508f', x: -0.3, y: 0, scale: 1 },
  { id: 50, phrase: 'A wild Diglett dug right through this page', color: '#8a5236', x: -0.3, y: 0, scale: 1 },
  { id: 425, phrase: 'A wild Drifloon floated away with this page', color: '#4d4583', x: 3, y: 0, scale: 0.92 },
  { id: 79, phrase: 'A wild Slowpoke forgot where this page is', color: '#a04f68', x: -1, y: 0, scale: 1 },
  { id: 109, phrase: 'A wild Koffing hid this page in smoke', color: '#4d4767', x: 1.3, y: 0.2, scale: 1 },
  { id: 590, phrase: 'You reached for a Poké Ball. It was a Foongus', color: '#4b6b4a', x: 0.7, y: 0, scale: 0.92 },
  { id: 446, phrase: 'A wild Munchlax ate this page', color: '#205f73', x: 0.5, y: 0, scale: 0.92 },
  { id: 320, phrase: 'A wild Wailmer splashed this page away', color: '#2b5c96', x: 0.5, y: 0, scale: 1 },
]
