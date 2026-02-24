import { useEffect, useState } from "react"
import { getPokemons } from "../services/pokemonServices"
import { PokemonCard } from "../components/pokemonCard"
import type { Pokemon } from "../type/pokemon"
import "../styles/pokemon.css"

export const Home = () => {
    const [pokemons, setPokemons] = useState<Pokemon[]>([])
    const [search, setSearch] = useState("")

    useEffect(() => {
        getPokemons().then(setPokemons)
    }, [])

    const discoverPokemon = (name: string) => {
        setPokemons((prev) =>
            prev.map((p) =>
                p.name === name ? { ...p, discovered: true } : p
            )
        )
    }

    const handleSearch = (value: string) => {
        const query = value.toLowerCase().trim()
        setSearch(value)

        if (!query) return

        setPokemons((prev) =>
            prev.map((p) =>
                p.name.toLowerCase() === query ? { ...p, discovered: true } : p
            )
        )
    }

    return (
        <div className="home">
            <header className="app-header">
                <h1>Pokédex</h1>
                <input
                    className="search"
                    type="text"
                    placeholder="Buscar Pokémon para descubrirlo..."
                    value={search}
                    onChange={(e) => handleSearch(e.target.value)}
                />
                <p className="discovered-count">
                    Descubiertos: {pokemons.filter((p) => p.discovered).length} / {pokemons.length}
                </p>
            </header>

            <div className="pokemon-grid">
                {pokemons.map((pokemon) => (
                    <PokemonCard
                        key={pokemon.id}
                        pokemon={pokemon}
                        onDiscover={discoverPokemon}
                    />
                ))}
            </div>
        </div>
    )
}