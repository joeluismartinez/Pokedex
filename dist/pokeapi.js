export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    constructor() { }
    async fetchLocations(pageURL) {
        if (pageURL === undefined) {
            pageURL = `${PokeAPI.baseURL}/location-area`;
        }
        try {
            const response = await fetch(pageURL, {
                method: "GET",
                mode: "cors",
            });
            return response.json();
        }
        catch (error) {
            console.error(`Error fetching locations from ${pageURL}:`, error);
            throw error;
        }
    }
    async fetchLocation(locationName) {
        const response = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`, {
            method: "GET",
            mode: "cors",
        });
        return response.json();
    }
}
