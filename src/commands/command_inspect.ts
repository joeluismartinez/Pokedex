import { State } from "../state";

export async function inspectCommand(
  state: State,
  name: string,
): Promise<void> {
  const pokemon = state.pokemon?.[name];
  if (pokemon) {
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log(`Stats:`);
    for (const stat of pokemon.stats) {
      console.log(`  -${stat.name}: ${stat.base_stat}`);
    }
    console.log(`Types:`);
    for (const type of pokemon.types) {
      console.log(`  -${type.name}`);
    }
  } else {
    console.log(`You have not caught ${name}`);
  }
}
