import { State } from "./state.js";

export async function commandPokedex(_state: State) {
    console.log("Your Pokedex:");
    for (const key in _state.pokedex) {
        console.log(`  - ${key}`);
    }
}
