export async function exploreCommand(state, locationName) {
    if (locationName === undefined) {
        console.log("No location name provided");
        return;
    }
    try {
        console.time('explore location');
        let location = await state.pokeAPI.fetchLocation(locationName);
        console.timeEnd('explore location');
        console.log(`Exploring ${locationName}... \nFound Pokemon:`);
        for (const pokemon of location['pokemon_encounters']) {
            console.log(`- ${pokemon.pokemon.name}`);
        }
    }
    catch (error) {
        if (error instanceof Error && error.message.includes("not found")) {
            console.log(`Location "${locationName}" not found.`);
        }
        else {
            throw error;
        }
    }
}
