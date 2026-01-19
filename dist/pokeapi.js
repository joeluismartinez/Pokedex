export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    constructor() { }
    async fetchLocations(pageURL) {
        const response = await fetch(`${PokeAPI.baseURL}/${pageURL}`, {
            method: "GET",
            mode: "cors",
        });
        return response.json();
    }
    async fetchLocation(locationName) {
        const response = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`, {
            method: "GET",
            mode: "cors",
        });
        return response.json();
    }
}
