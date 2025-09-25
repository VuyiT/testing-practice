function analyzeArray(arr) {
    return {
        average: function() {
            return (arr.reduce((prev, cur) => prev + cur, 0)) / arr.length;
        }
    }
}

export const object = analyzeArray([1,8,3,4,2,6]);