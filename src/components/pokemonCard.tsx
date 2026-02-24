import type { Pokemon } from "../type/pokemon"

interface Props {
    pokemon: Pokemon
    onDiscover: (name: string) => void
}

const typeColors: Record<string, string> = {
    fire: "#F08030",
    water: "#6890F0",
    grass: "#78C850",
    electric: "#F8D030",
    psychic: "#F85888",
    ice: "#98D8D8",
    dragon: "#7038F8",
    dark: "#705848",
    fairy: "#EE99AC",
    normal: "#A8A878",
    fighting: "#C03028",
    flying: "#A890F0",
    poison: "#A040A0",
    ground: "#E0C068",
    rock: "#B8A038",
    bug: "#A8B820",
    ghost: "#705898",
    steel: "#B8B8D0",
}

export const PokemonCard = ({ pokemon, onDiscover }: Props) => {
    const { id, name, image, discovered, types, height, weight, abilities } = pokemon

    return (
        <div className={`card ${!discovered ? "locked" : ""}`}>
            <span className="pokemon-id">#{String(id).padStart(3, "0")}</span>
            <img src={image} alt={name} />
            <h3>{name}</h3>

            <div className="types">
                {types.map((type) => (
                    <span
                        key={type}
                        className="type-badge"
                        style={{ backgroundColor: discovered ? (typeColors[type] ?? "#777") : "#aaa" }}
                    >
                        {type}
                    </span>
                ))}
            </div>

            {discovered && (
                <div className="pokemon-details">
                    <div className="detail-row">
                        <span>📏 {height / 10} m</span>
                        <span>⚖️ {weight / 10} kg</span>
                    </div>
                    <div className="abilities">
                        {abilities.map((ability) => (
                            <span key={ability} className="ability-badge">{ability}</span>
                        ))}
                    </div>
                </div>
            )}

            {!discovered && (
                <button className="discover-btn" onClick={() => onDiscover(name)}>
                    Descubrir
                </button>
            )}
        </div>
    )
}