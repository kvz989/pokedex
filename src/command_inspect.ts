import { State } from "./state.js";

export async function commandInspect(_state: State, pokemonName: string) {
    if (_state.pokedex[pokemonName]) {
        const data = _state.pokedex[pokemonName];
        console.log(`Name: ${data.name}`);
        console.log(`Height: ${data.height}`);
        console.log(`Weight: ${data.weight}`);
        console.log("Stats:");
        for (const stat of data.stats) {
            console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
        }
        console.log("Types:");
        for (const typ of data.types) {
            console.log(`  -${typ.type.name}`);
        }
    } else {
        console.log("you have not caught that pokemon");
    }
}
