export async function helpCommand():Promise<void> {
   console.log("Welcome to the Pokedex!");
   console.log("Usage:\n");
   console.log("help: Displays a help message");
   console.log("exit: Exit the Pokedex");
   console.log("map: Maps the location");
   console.log("mapb: Maps back to the previous location");
   console.log("explore: Explores the location");
   console.log("catch: Catches the pokemon");
}