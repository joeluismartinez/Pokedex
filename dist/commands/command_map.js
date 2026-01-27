export async function mapCommand(state) {
    if (state.nextLocationsURL !== "") {
        console.time('fetchLocations');
        let results = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
        console.timeEnd('fetchLocations');
        for (const result of results.results) {
            console.log(result.name);
        }
        state.nextLocationsURL = results.next ?? "";
        state.prevLocationsURL = results.previous ?? "";
    }
    else {
        let results = await state.pokeAPI.fetchLocations();
        for (const result of results.results) {
            console.log(result.name);
        }
        state.nextLocationsURL = results.next ?? "";
    }
}
