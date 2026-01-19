import { State } from "../state.js";

export async function mapBackCommand(state: State):Promise<void> {
    console.log("Pokedex > map back");
    if (state.prevLocationsURL !== "") {
        let results = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
        console.log(results);
        state.nextLocationsURL = results.next ?? "";
        state.prevLocationsURL = results.previous ?? "";
    } else {
        console.log("No previous locations found");
    }
}