export async function startREPL(state) {
    const rl = state.readline;
    rl.prompt();
    rl.on("line", async (line) => {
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
        try {
            await state.commands[command].callback(state);
        }
        catch (err) {
            console.error("Command error:", err);
        }
        rl.prompt();
    });
    rl.on("close", rl.close);
}
export function cleanInput(input) {
    return input
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z ]/g, "")
        .split(" ")
        .filter((el) => el !== "");
}
