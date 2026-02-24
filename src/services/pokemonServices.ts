import type { Pokemon } from "../type/pokemon.ts"
import type { PokemonApi } from "../type/pokemonApi"

export const mapPokemon = (apiPokemon: PokemonApi): Pokemon => {
    const { id, name, sprites } = apiPokemon

    return {
        id,
        name,
        image: sprites.front_default,
        description: ""
    }
    }