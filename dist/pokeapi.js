import { Cache } from "./pokecache.js";
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    async fetchLocations(pageURL) {
        let cache = new Cache(1000);
        if (pageURL === undefined) {
            pageURL = `${PokeAPI.baseURL}/location-area`;
        }
        if (cache.getFromCache(pageURL) !== undefined) {
            return cache.getFromCache(pageURL);
        }
        try {
            const response = await fetch(pageURL, {
                method: "GET",
                mode: "cors",
            });
            cache.addToCache(pageURL, response);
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
