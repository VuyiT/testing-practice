import { reverseString } from "../functions/reverseString";

test("turn 'john' to 'nhoj'", () => {
    expect(reverseString("john")).toBe("nhoj");
})

test("turn 'you are will' to 'lliw era uoy'", () => {
    expect(reverseString("you are will")). toBe("lliw era uoy");
})