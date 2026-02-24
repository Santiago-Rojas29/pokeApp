import { getPokemonList, getPokemonDetail } from "../api/pokeApi"
import type { PokemonListItem, PokemonApi } from "../type/pokemonApi"
import type { Pokemon } from "../type/pokemon"

const mapPokemon = (apiPokemon: PokemonApi): Pokemon => {
    const { id, name, sprites, types, height, weight, abilities } = apiPokemon

    return {
        id,
        name,
        image: sprites.front_default,
        description: "Un Pokémon misterioso",
        discovered: false,
        types: types.map(({ type }) => type.name),
        height,
        weight,
        abilities: abilities
            .filter(({ is_hidden }) => !is_hidden)
            .map(({ ability }) => ability.name),
    }
}

export const getPokemons = async (): Promise<Pokemon[]> => {
    const list: PokemonListItem[] = await getPokemonList()

    const details = await Promise.all(
        list.map(async (item) => {
            const detail: PokemonApi = await getPokemonDetail(item.url)
            return mapPokemon(detail)
        })
    )

    return details
}