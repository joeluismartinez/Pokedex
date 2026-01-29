import { State } from "../state.js";

export async function pokedexCommand(state: State): Promise<void> {
  let pokedex = state.pokemon;
  console.log("Your Pokedex:");
  if (Object.keys(pokedex).length === 0) {
    console.log("You haven't caught any pokemon yet");
    return;
  }
  for (const pokemon in pokedex) {
    console.log(` -${pokemon}`);
  }
}
