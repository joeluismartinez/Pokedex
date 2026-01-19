export async function exitCommand(): Promise<void> {
    console.log("Closing the Pokedex... Goodbye!");
    process.exit(0);
}
