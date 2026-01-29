import { Pokemon, State } from "../state.js";

export async function catchCommand(
  state: State,
  pokemonName: string,
): Promise<void> {
  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  const roll = Math.floor(Math.random() * 100) + 1;
  const result = await state.pokeAPI.fetchPokemonInformation(pokemonName);
  console.log(roll);

  if (roll > result["base_experience"]) {
    console.log(`You caught ${pokemonName}!`);
    state.pokemon[pokemonName] = Pokemon.parse(result);
  } else {
    console.log(`You missed ${pokemonName}...`);
  }
}
