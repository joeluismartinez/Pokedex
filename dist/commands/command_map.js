export async function mapCommand(state) {
    console.log("Pokedex > map");
    if (state.nextLocationsURL !== "") {
        let results = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
        console.log(results);
        state.nextLocationsURL = results.next ?? "";
        state.prevLocationsURL = results.previous ?? "";
    }
    else {
        let results = await state.pokeAPI.fetchLocations();
        console.log(results);
        state.nextLocationsURL = results.next ?? "";
    }
}
