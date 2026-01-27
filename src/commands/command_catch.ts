import { State } from "../state.js";

export async function catchCommand(state: State, pokemonName: string): Promise<void> {
    console.log(`Catching ${pokemonName}...`);
}