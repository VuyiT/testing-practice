import { capitalize } from "../functions/capitalize.js";

test("capitalize 'j' of 'john'", () => {
    expect(capitalize("john")).toBe("John");
})