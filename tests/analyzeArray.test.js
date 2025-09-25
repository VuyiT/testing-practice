import { object } from "../functions/analyzeArray";

test("will return an average of 4 from [1,8,3,4,2,6]", () => {
    expect(object.average()).toBe(4);
});

test("will return a min of 1 from [1,8,3,4,2,6]", () => {
    expect(object.min()).toBe(1);
});

test("will return a max of 8 from [1,8,3,4,2,6]", () => {
    expect(object.max()).toBe(8);
});

test("will return length of 6 from [1,8,3,4,2,6]", () => {
    expect(object.length()).toBe(6);
});