import { State } from "./state.js";

export async function commandHelp(_state: State): Promise<void> {
    console.log("Welcome to the Pokedex!\n");
    console.log("Usage: \n");
    console.log("\n");
    console.log("help: Displays a help message");
    console.log("map: Fetches a list of location areas");
    console.log("exit: Exit the Pokedex");
};
