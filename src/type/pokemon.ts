export interface Pokemon {
    id: number
    name: string
    image: string
    description: string
    discovered: boolean
    types: string[]
    height: number
    weight: number
    abilities: string[]
}