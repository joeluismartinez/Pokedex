import { State } from "../state.js";

export async function catchCommand(state: State, pokemonName: string): Promise<void> {
  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  let roll = Math.floor(Math.random() * 100) + 1;
  let result = await state.pokeAPI.fetchPokemonInformation(pokemonName);
  console.log(roll);

  if (roll > result['base_experience']) {
    console.log(`You caught ${pokemonName}!`);
    state.pokemon[pokemonName] = {
      name: pokemonName,
      base_experience: result['base_experience'],
    };
    console.log(state.pokemon);
  } else {
    console.log(`You missed ${pokemonName}...`);
  }
}

