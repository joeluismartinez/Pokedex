import { State } from "./state";

export function startREPL(state: State): void {

  const rl = state.readline;
  rl.prompt();

  rl.on("line", (line: string) => {
    const cleaned = cleanInput(line);
    if (cleaned.length === 0) {
      rl.prompt();
      return;
    }

    const command = cleaned[0];

    if (!(command in state.commands)) {
      console.log(`Unknown command: ${command}`);
      rl.prompt();
      return;
    }

    state.commands[command].callback(state);
    rl.prompt();
  });

  rl.on("close", rl.close);
    
}

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-zA-Z ]/g, "")
    .split(" ")
    .filter((el) => el !== "");
}
