import { object } from "../functions/analyzeArray";

test("will return an average of 4 from [1,8,3,4,2,6]", () => {
    expect(object.average()).toBe(4);
});