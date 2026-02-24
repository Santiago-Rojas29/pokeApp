export const getPokemonList = async () => {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
    const data = await response.json()

    const { results } = data   
    return results
}
