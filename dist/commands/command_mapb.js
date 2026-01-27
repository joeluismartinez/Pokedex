export async function mapBackCommand(state) {
    if (state.prevLocationsURL !== "") {
        console.time('fetchLocations');
        let results = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
        console.timeEnd('fetchLocations');
        for (const result of results.results) {
            console.log(result.name);
        }
        state.nextLocationsURL = results.next ?? "";
        state.prevLocationsURL = results.previous ?? "";
    }
    else {
        console.log("No previous locations found");
    }
}
