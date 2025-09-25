function analyzeArray(arr) {
    return {
        average: function() {
            return (arr.reduce((prev, cur) => prev + cur, 0)) / arr.length;
        },

        min: function() {
            const sortedArr = arr.sort(function(a, b) {return a - b; });
            return sortedArr[0];
        },

        max: function() {
            const sortedArr = arr.sort(function(a, b) {return a - b; });
            return sortedArr.at(-1);
        },

        length: function() {
            return arr.length;
        }
    }
}

export const object = analyzeArray([1,8,3,4,2,6]);