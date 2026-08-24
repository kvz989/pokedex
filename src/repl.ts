import { State } from "./state.js";

export function startREPL(state: State) {
    state.readline.prompt();

    state.readline.on('line', async (input: string) => {
        const cleaned: string[] = cleanInput(input);
        if (cleaned.length === 0) {
            state.readline.prompt();
            return;
        }
        console.log("Processing input:", input, "Words:", cleaned);
        const userCommand = cleaned[0];
        const locationName = cleaned[1];
        if (Object.hasOwn(state.commands, userCommand)) {
            const command = state.commands[userCommand];
            console.log("Found cmd: ", command);
            try {
                console.log("About to execute callback...");
                await command.callback(state, locationName);
                console.log("Callback finished executing.");
            } catch (error) {
                console.log("Error found");
                console.error(error);
            }
        }
        else {
            console.log("Unknown command");
        }
        state.readline.prompt()
    });
    return;
}

export function cleanInput(input: string): string[] {
    if (input.length === 0) {
        return [];
    }
    const outputArr: string[] = input.trim().toLowerCase().split(/\s+/);
    return outputArr;
}
