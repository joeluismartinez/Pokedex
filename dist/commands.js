export function exitCommand() {
    console.log("Closing the Pokedex... Goodbye!");
    process.exit(0);
}
export function helpCommand() {
    console.log("Available commands:");
    console.log("exit - Exits the pokedex");
    console.log("help - Shows the help menu");
}
