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
            if (!response.ok) {
                throw new Error(`Failed to fetch locations from ${pageURL}: ${response.status} ${response.statusText}`);
            }
            cache.addToCache(pageURL, response);
            return response.json();
        }
        catch (error) {
            console.error(`Error fetching locations from ${pageURL}:`, error);
            throw error;
        }
    }
    async fetchLocation(locationName) {
        let cache = new Cache(1000);
        if (cache.getKey(locationName)) {
            return cache.getFromCache(locationName);
        }
        const response = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`, {
            method: "GET",
            mode: "cors",
        });
        if (!response.ok) {
            throw new Error(`Location not found: ${locationName}`);
        }
        cache.addToCache(locationName, response.json);
        return response.json();
    }
    async fetchPokemonInformation(pokemonName) {
        try {
            const response = await fetch(`${PokeAPI.baseURL}/pokemon/${pokemonName}`, {
                method: "GET",
                mode: "cors",
            });
            if (!response.ok) {
                throw new Error(`Pokemon not found: ${pokemonName}`);
            }
            return response.json();
        }
        catch (error) {
            console.error(`Error fetching pokemon information for ${pokemonName}:`, error);
            throw error;
        }
    }
}
