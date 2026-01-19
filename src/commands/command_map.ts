import { State } from "../state.js";

export async function mapCommand(state: State):Promise<void> {
    console.log("Pokedex > map");
    if (state.nextLocationsURL !== "") {
        let results = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
        console.log(results);
        state.nextLocationsURL = results.next ?? "";
        state.prevLocationsURL = results.previous ?? "";
    } else {
        let results = await state.pokeAPI.fetchLocations();
        console.log(results);
        state.nextLocationsURL = results.next ?? "";
    }
}