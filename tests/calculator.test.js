import { calculator } from "../functions/calculator";

test("adds 1 + 2 to equal 3", () => {
    expect(calculator.add(1, 2)).toBe(3);
});

test("adds 1 + (-2) to equal -1", () => {
    expect(calculator.add(1, -2)).toBe(-1);
})