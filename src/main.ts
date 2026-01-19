import {startREPL} from "./repl.js";
import { initState, State } from "./state.js";

const state: State = initState();
await startREPL(state);