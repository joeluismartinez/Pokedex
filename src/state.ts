import { createInterface, Interface } from "readline";
import { exitCommand } from "./commands/command_exit.js";
import { helpCommand } from "./commands/command_help.js";
import { mapCommand } from "./commands/command_map.js";



export interface State {
  readline: Interface;
  commands: Record<string, CLICommand>;
}

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => void;
};

export function initState(): State {

  const commands = getCommands();

  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex> "
  });

  const state: State = {
    readline: rl,
    commands: commands,
  };

  return state;
}

export function getCommands(): Record<string, CLICommand> {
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