import { CLICommand } from "./state.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMapBackward, commandMapForward } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";


export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Fetches a list of the next twenty location areas",
            callback: commandMapForward,
        },
        mapb: {
            name: "mapb",
            description: "Fetches a list of the previous twenty location areas",
            callback: commandMapBackward,
        },
        explore: {
            name: "explore",
            description: "Fetches a list of pokemon in the selected area",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Catches a pokemon and adds it to the pokedex if new",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Displays a list of the pokemon's stats",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Displays a list of all caught pokemon",
            callback: commandPokedex,
        }
    };
}
