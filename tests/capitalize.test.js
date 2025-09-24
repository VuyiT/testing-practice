import { capitalize } from "../functions/capitalize.js";

test("capitalize 'j' of 'john'", () => {
    expect(capitalize("john")).toBe("John");
})

test("capitalize first letter of sentence words", () => {
    expect(capitalize("i am going to town")).toBe("I Am Going To Town");
})

test("capitalize first letter of uppercase word", () => {
    expect(capitalize("WENDALL")).toBe("Wendall");
})