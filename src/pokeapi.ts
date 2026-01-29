import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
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
        throw new Error(
          `Failed to fetch locations from ${pageURL}: ${response.status} ${response.statusText}`,
        );
      }
      cache.addToCache(pageURL, response);
      return response.json();
    } catch (error) {
      console.error(`Error fetching locations from ${pageURL}:`, error);
      throw error;
    }
  }

  async fetchLocation(locationName: string): Promise<any> {
    let cache = new Cache(1000);

    if (cache.getKey(locationName)) {
      return cache.getFromCache(locationName);
    }

    const response = await fetch(
      `${PokeAPI.baseURL}/location-area/${locationName}`,
      {
        method: "GET",
        mode: "cors",
      },
    );

    if (!response.ok) {
      throw new Error(`Location not found: ${locationName}`);
    }

    cache.addToCache(locationName, response.json);

    return response.json();
  }

  async fetchPokemonInformation(pokemonName: string): Promise<any> {
    try {
      const response = await fetch(
        `${PokeAPI.baseURL}/pokemon/${pokemonName}`,
        {
          method: "GET",
          mode: "cors",
        },
      );
      if (!response.ok) {
        throw new Error(`Pokemon not found: ${pokemonName}`);
      }
      return response.json();
    } catch (error) {
      console.error(
        `Error fetching pokemon information for ${pokemonName}:`,
        error,
      );
      throw error;
    }
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  name: string;
  url: string;
};
