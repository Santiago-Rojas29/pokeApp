export const getPokemonList = async () => {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
    const data = await response.json()
    return data.results
    }

    export const getPokemonDetail = async (url: string) => {
    const response = await fetch(url)
    return await response.json()
}