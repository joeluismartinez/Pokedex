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
      cache.addToCache(pageURL, response);
      return response.json();
    } catch (error) {
      console.error(`Error fetching locations from ${pageURL}:`, error);
      throw error;
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const response = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`, {
      method: "GET",
      mode: "cors",
    });

    return response.json()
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
