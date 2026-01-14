import { createInterface } from "readline";
import { exitCommand } from "./commands/command_exit.js";
import { helpCommand } from "./commands/command_help.js";
export function startREPL() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex> "
    });
    rl.prompt();
    rl.on("line", (line) => {
        const cleaned = cleanInput(line);
        if (cleaned.length === 0) {
            rl.prompt();
            return;
        }
        const command = cleaned[0];
        if (!(command in getCommands())) {
            console.log(`Unknown command: ${command}`);
            rl.prompt();
            return;
        }
        getCommands()[command].callback(getCommands());
        rl.prompt();
    });
    rl.on("close", exitCommand);
}
export function cleanInput(input) {
    return input.trim().toLowerCase().replace(/[^a-zA-Z ]/g, "").split(" ").filter(el => { return el !== ""; });
}
export function getCommands() {
    return {
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: exitCommand,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: helpCommand,
        },
        // can add more commands here
    };
}
