import { PokeAPI } from "./pokeapi.js";
async function testPokeAPI() {
    console.log("Testing PokeAPI.fetchLocations...\n");
    const api = new PokeAPI();
    try {
        const result = await api.fetchLocations("location-area");
        console.log("✅ API call successful!\n");
        console.log("Response dump:");
        console.log(JSON.stringify(result, null, 2));
        console.log("\n--- Summary ---");
        console.log(`Total count: ${result.count}`);
        console.log(`Results returned: ${result.results.length}`);
        console.log(`Next page: ${result.next || "null"}`);
        console.log(`Previous page: ${result.previous || "null"}`);
        if (result.results.length > 0) {
            console.log("\n--- First few results ---");
            result.results.slice(0, 5).forEach((location, index) => {
                console.log(`${index + 1}. ${location.name} - ${location.url}`);
            });
        }
    }
    catch (error) {
        console.error("❌ Error calling API:");
        console.error(error);
        process.exit(1);
    }
}
async function testFetchLocation() {
    console.log("\n\n========================================\n");
    console.log("Testing PokeAPI.fetchLocation...\n");
    const api = new PokeAPI();
    try {
        // Test with a known location name
        const locationName = "canalave-city-area";
        console.log(`Fetching location: ${locationName}\n`);
        const result = await api.fetchLocation(locationName);
        console.log("✅ API call successful!\n");
        console.log("Response dump:");
        console.log(JSON.stringify(result, null, 2));
        console.log("\n--- Summary ---");
        const location = result;
        if (location.name) {
            console.log(`Location name: ${location.name}`);
        }
        if (location.id) {
            console.log(`Location ID: ${location.id}`);
        }
        if (location.location) {
            console.log(`Parent location: ${location.location.name} (${location.location.url})`);
        }
        if (location.names && location.names.length > 0) {
            console.log(`\nNames in different languages:`);
            location.names.forEach((nameObj) => {
                console.log(`  - ${nameObj.language.name}: ${nameObj.name}`);
            });
        }
        if (location.pokemon_encounters && location.pokemon_encounters.length > 0) {
            console.log(`\nPokemon found here: ${location.pokemon_encounters.length}`);
            location.pokemon_encounters.slice(0, 5).forEach((encounter, index) => {
                console.log(`  ${index + 1}. ${encounter.pokemon.name}`);
            });
            if (location.pokemon_encounters.length > 5) {
                console.log(`  ... and ${location.pokemon_encounters.length - 5} more`);
            }
        }
    }
    catch (error) {
        console.error("❌ Error calling API:");
        console.error(error);
        process.exit(1);
    }
}
async function runAllTests() {
    await testPokeAPI();
    // await testFetchLocation();
}
runAllTests();
