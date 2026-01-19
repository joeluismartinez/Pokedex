import { describe, it, expect, vi } from "vitest";
import { PokeAPI } from "./pokeapi.js";
describe("PokeAPI", () => {
    describe("fetchLocations", () => {
        it("should fetch location areas from the API", async () => {
            const api = new PokeAPI();
            const result = await api.fetchLocations("location-area");
            // Verify the response structure matches ShallowLocations type
            expect(result).toHaveProperty("count");
            expect(result).toHaveProperty("next");
            expect(result).toHaveProperty("previous");
            expect(result).toHaveProperty("results");
            expect(Array.isArray(result.results)).toBe(true);
            // Verify results array structure
            if (result.results.length > 0) {
                expect(result.results[0]).toHaveProperty("name");
                expect(result.results[0]).toHaveProperty("url");
                expect(typeof result.results[0].name).toBe("string");
                expect(typeof result.results[0].url).toBe("string");
            }
            // Verify types
            expect(typeof result.count).toBe("number");
            expect(result.next === null || typeof result.next === "string").toBe(true);
            expect(result.previous === null || typeof result.previous === "string").toBe(true);
        });
        it("should handle API errors gracefully", async () => {
            const api = new PokeAPI();
            // Test with an invalid endpoint
            await expect(api.fetchLocations("invalid-endpoint-12345")).rejects.toThrow();
        });
        it("should work with mocked fetch", async () => {
            // Mock fetch for unit testing
            const mockResponse = {
                count: 2,
                next: "https://pokeapi.co/api/v2/location-area/?offset=20&limit=20",
                previous: null,
                results: [
                    { name: "canalave-city-area", url: "https://pokeapi.co/api/v2/location-area/1/" },
                    { name: "eterna-city-area", url: "https://pokeapi.co/api/v2/location-area/2/" },
                ],
            };
            global.fetch = vi.fn().mockResolvedValue({
                json: async () => mockResponse,
            });
            const api = new PokeAPI();
            const result = await api.fetchLocations("location-area");
            expect(result).toEqual(mockResponse);
            expect(global.fetch).toHaveBeenCalledWith("https://pokeapi.co/api/v2/location-area", { method: "GET", mode: "cors" });
            // Clean up
            vi.restoreAllMocks();
        });
    });
});
