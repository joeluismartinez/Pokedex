import { cleanInput } from "./repl";
import { describe, it, expect } from "vitest";
describe.each([
    {
        input: "  hello  world  ",
        expected: ["hello", "world"],
    },
    {
        input: "Hello, world!",
        expected: ["hello", "world"],
    },
    {
        input: "Hello, world! Hello, world!",
        expected: ["hello", "world", "hello", "world"],
    }
])("cleanInput($input)", ({ input, expected }) => {
    it(`Expected: ${expected}`, () => {
        let actual = cleanInput(input);
        // The `expect` and `toHaveLength` functions are from vitest
        // they will fail the test if the condition is not met
        expect(actual).toHaveLength(expected.length);
        for (const i in expected) {
            // likewise, the `toBe` function will fail the test if the values are not equal
            expect(actual[i]).toBe(expected[i]);
        }
    });
});
