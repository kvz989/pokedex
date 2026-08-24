import { State } from "./state.js";

export async function commandExplore(_state: State, locationName: string) {
    console.log("Exploring pastoria-city-area...");
    const locationData = await _state.pokeAPI.fetchLocation(locationName);
    console.log("Found Pokemon:");
    for (const encounter of locationData.pokemon_encounters) {
        console.log(` - ${encounter.pokemon.name}`);
    }
}
