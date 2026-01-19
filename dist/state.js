import { createInterface } from "readline";
import { exitCommand } from "./commands/command_exit.js";
import { helpCommand } from "./commands/command_help.js";
import { mapCommand } from "./commands/command_map.js";
export function initState() {
    const commands = getCommands();
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex> "
    });
    const state = {
        readline: rl,
        commands: commands,
    };
    return state;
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
        map: {
            name: "map",
            description: "Maps poke location",
            callback: mapCommand,
        }
    };
}
