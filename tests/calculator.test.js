import { Calculator } from "../functions/calculator";

test("adds 1 + 2 to equal 3", () => {
    expect(Calculator.add(1, 2)).toBe(3);
});