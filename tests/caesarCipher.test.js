import { caesarCipher } from "../functions/caesarCipher";

test("decode 'xyz' to 'abc'", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
})