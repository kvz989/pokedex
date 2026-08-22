import { CLICommand } from "./state.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMapBackward, commandMapForward } from "./command_map.js";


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
        }
    };
}
