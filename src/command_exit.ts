import { State } from "./state.js";

export async function commandExit(_state: State): Promise<void> {
    console.log("Closing the Pokedex... Goodbye!");
    _state.readline.close();
    process.exit(0);
};
