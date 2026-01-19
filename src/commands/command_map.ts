import { PokeAPI } from "../pokeapi.js";

export function mapCommand():void {
    console.log('Pokedex> Map')
    const resp = new PokeAPI();
    let results = resp.fetchLocations("location-area");
    console.log(results)
}