export async function pokedexCommand(state) {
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
