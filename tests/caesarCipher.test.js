import { caesarCipher } from "../functions/caesarCipher";

test("decode 'xyz' to 'abc'", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("turn 'HeLLo' to 'KhOOr'", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("turn 'Hello World!' to 'Khoor Zruog!'", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});