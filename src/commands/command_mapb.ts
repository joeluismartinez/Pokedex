import { State } from "../state.js";

export async function mapBackCommand(state: State):Promise<void> {
    if (state.prevLocationsURL !== "") {
        console.time('fetch locations backwards');
        let results = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
        console.timeEnd('fetch locations backwards');
        for (const result of results.results) {
            console.log(result.name);
        }
        state.nextLocationsURL = results.next ?? "";
        state.prevLocationsURL = results.previous ?? "";
    } else {
        console.log("No previous locations found");
    }
}