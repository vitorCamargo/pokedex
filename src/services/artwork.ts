const ARTWORK_URL = 'https://raw.githubusercontent.com/HybridShivam/Pokemon/master/assets/images'

export function getArtworkUrl(id: number) {
  return `${ARTWORK_URL}/${String(id).padStart(4, '0')}.png`
}
