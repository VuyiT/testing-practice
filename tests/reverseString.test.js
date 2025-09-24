import { reverseString } from "../functions/reverseString";

test("turn 'john' to 'nhoj'", () => {
    expect(reverseString("john")).toBe("nhoj");
})