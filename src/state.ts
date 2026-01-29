import { createInterface, Interface } from "readline";
import { exitCommand } from "./commands/command_exit.js";
import { helpCommand } from "./commands/command_help.js";
import { mapCommand } from "./commands/command_map.js";
import { PokeAPI } from "./pokeapi.js";
import { mapBackCommand } from "./commands/command_mapb.js";
import { exploreCommand } from "./commands/command_explore.js";
import { catchCommand } from "./commands/command_catch.js";
import { inspectCommand } from "./commands/command_inspect.js";
import { pokedexCommand } from "./commands/command_pokedex.js";
import { z } from "zod";

export const Pokemon = z.object({
  name: z.string(),
  base_experience: z.number(),
  height: z.number(),
  weight: z.number(),
  stats: z
    .array(
      z.object({
        base_stat: z.number(),
        stat: z.object({ name: z.string() }),
      }),
    )
    .transform((stats) =>
      stats.map((s) => ({ name: s.stat.name, base_stat: s.base_stat })),
    ),
  types: z
    .array(
      z.object({
        type: z.object({ name: z.string() }),
      }),
    )
    .transform((types) => types.map((t) => ({ name: t.type.name }))),
});

export type Pokemon = z.infer<typeof Pokemon>;

export interface State {
  readline: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPI;
  nextLocationsURL: string;
  prevLocationsURL: string;
  pokemon: Record<string, Pokemon>;
}

export type StateCallback = (state: State, ...args: any[]) => Promise<void>;

export type CLICommand = {
  name: string;
  description: string;
  callback: StateCallback;
  parameters?: {
    name: string;
    description: string;
    required: boolean;
  }[];
};

export function initState(): State {
  const commands = getCommands();
  const pokeAPI = new PokeAPI();

  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex> ",
  });

  const state: State = {
    readline: rl,
    commands: commands,
    pokeAPI: pokeAPI,
    nextLocationsURL: "",
    prevLocationsURL: "",
    pokemon: {},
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
    },
    mapb: {
      name: "mapb",
      description: "Maps back to the previous location",
      callback: mapBackCommand,
    },
    catch: {
      name: "catch",
      description: "Catches the pokemon",
      callback: catchCommand,
      parameters: [
        {
          name: "pokemonName",
          description: "The name of the pokemon to catch",
          required: true,
        },
      ],
    },
    explore: {
      name: "explore",
      description: "Explores the location",
      callback: exploreCommand,
      parameters: [
        {
          name: "locationName",
          description: "The name of the location to explore",
          required: false,
        },
      ],
    },
    inspect: {
      name: "inspect",
      description: "Inspects the pokemon",
      callback: inspectCommand,
      parameters: [
        {
          name: "pokemonName",
          description: "The name of the pokemon to inspect",
          required: true,
        },
      ],
    },
    pokedex: {
      name: "pokedex",
      description: "Displays the pokedex",
      callback: pokedexCommand,
    },
  };
}
