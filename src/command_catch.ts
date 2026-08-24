import { State } from "./state.js";
const EASY_MAX = 50;
const MEDIUM_MAX = 200;
const catchPercentages = { "easy": 0.75, "medium": 0.5, "hard": 0.2 };

export async function commandCatch(_state: State, pokemonName: string) {
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    let chance;
    const pokemonData = await _state.pokeAPI.fetchPokemon(pokemonName);
    const base_experience = pokemonData.base_experience;
    if (base_experience < EASY_MAX) {
        chance = catchPercentages["easy"];
    } else if (base_experience < MEDIUM_MAX) {
        chance = catchPercentages["medium"];
    } else {
        chance = catchPercentages["hard"];
    }
    if (Math.random() < chance) {
        _state.pokedex[pokemonName] = pokemonData;
        console.log(`${pokemonName} was caught!`);
    } else {
        console.log(`${pokemonName} escaped!`);
    }


}
