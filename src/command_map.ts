import { State } from "./state.js";

export async function commandMapForward(_state: State): Promise<void> {
    console.log("Fetching next twenty locations...");
    const locations = await _state.pokeAPI.fetchLocations(_state.nextLocationsURL);

    _state.nextLocationsURL = locations.next;
    _state.previousLocationsURL = locations.previous;

    for (const loc of locations.results) {
        console.log(loc.name);
    }

}

export async function commandMapBackward(_state: State): Promise<void> {
    console.log("Fetching previous twenty locations...");
    const locations = await _state.pokeAPI.fetchLocations(_state.previousLocationsURL);

    _state.nextLocationsURL = locations.next;
    _state.previousLocationsURL = locations.previous;

    for (const loc of locations.results) {
        console.log(loc.name);
    }
}
