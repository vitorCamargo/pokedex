# Decisions

Open `draft.html` in a browser to see the approved design (it needs internet).

## Stack

- Vue 3, Vite, TypeScript, Vue Router and Pinia. No Nuxt.
- Our own fetch composable, with loading, error and cancellation.
- PokéAPI over REST. GraphQL was rejected because it is still beta.
- The interface is in English only.
- Personal, non-commercial project.

## Principle

The listing is sober. The detail page carries the beauty.

## Home

- Pale grey page (`#f6f8fc`). The Poké Ball symbol (`src/assets/pokeball.svg`) sits in the top-left corner and takes the type colour of the hovered card.
- Card grid. The card is short and the Pokémon stands out above it, centred. Text is compact and left aligned: number, name and round type symbols without words.
- Only the colour of the main type. No gradients.
- Official artwork. Two card tones are still in the running: light (pastel) and muted.
- No zoom or lift on hover, only a soft shadow. Hover effects will be refined later.
- Image sizes must look consistent: same visual weight, adjusted by the real height.
- Mega, Gigantamax and regional forms do not get their own cards. Symbols on the card show that they exist. Hovering one switches the card to that form, clicking opens it. On touch, tapping toggles it. The current symbols are provisional.
- Clicking a card zooms it into the detail page while the Poké Ball grows in the same corner (View Transitions API).
- Search expands from an icon in the header and finds names, numbers and forms.
- Filters open in a popover: type (up to two), region, rarity and forms. No colour filter.
- To build: a vertical quick-jump bar on the empty side of the page. Dragging goes from the first to the last Pokémon, a tooltip shows icon, name, number and region, and the list follows. Thinner on mobile. `draft-quick-jump.html` has the old horizontal version, only as a reference for that behaviour.

## Detail

- Approved, with more changes expected later.
- Full-screen type colour, giant artwork, blurred image while it loads.
- Pokémon selector on the left, horizontal on mobile.
- Shiny view and forms inside the page.

## Loading

One reusable component for every loading state that is not a skeleton: the Poké Ball symbol spinning, grey by default, in the type colour when it is known.

## 404

- Full-screen colour, the Pokémon between the two 4s (in front of the first, behind the second), title, short text and a button. No motion.
- A Pokémon number that does not exist (`/pokemon/99999`) shows this same page, just like an unknown URL (`/pokemon/abc`). Built with the detail page.
- Each Pokémon must be configurable: id, phrase, colour, horizontal position, vertical position and scale, because every artwork has its own visual centre.

## Rejected

3D models, Pokémon GO and HOME art, carousel, drawn scenes per type, colour wall, list of names, red Poké Ball loader, enlarged pixel art.

## Data sources

- List: `pokemon-species`, `pokemon`, 18 `type` and 9 `generation` requests (29 in total, about 720 KB).
- Rarity exists only inside each species, so generate a small static file once.
- Heights: `data/v2/csv/pokemon.csv` in the PokeAPI/pokeapi repository.
- Artwork: `HybridShivam/Pokemon`, folders `assets/imagesHQ`, `assets/images` and `assets/thumbnails-compressed`, file `{id with 4 digits}.png`.
- Forms and shiny: `PokeAPI/sprites`, `other/official-artwork/{id}.png` and `other/official-artwork/shiny/{id}.png` (475px). Four Megas have no shiny.
- Type symbols: `duiker101/pokemon-type-svg-icons`.
- Small icons: Pokémon Showdown `pokemonicons-sheet.png`. Animated ones from PokeAPI cover only 1 to 649.
- GitHub refused some images when many loaded at once, so keep the card images inside the project.

## Build order

1. Base: type colours, fonts, routes, data composable.
2. Loading and 404.
3. Home: card, grid, search, filters, quick-jump bar.
4. Detail page.
5. Transition between home and detail.
