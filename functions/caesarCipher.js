export function caesarCipher(string, shiftFactor) {
    const alpha = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
    const alphabet = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
    const frontLetters = alpha.splice(0, shiftFactor);
    const shiftedAlpha = alpha.concat(frontLetters);
    const splitString = [...string];

    const indexArray = [];
    for (let letter of splitString) {

        for (let element of shiftedAlpha) {
            if (letter === element) {
            const indices =  alphabet.indexOf(letter);
            indexArray.push(indices);
            }
        }
    }

    const cipherArray = [];
    for (let index of indexArray) {
        const thingy = shiftedAlpha[index];
        cipherArray.push(thingy);
    }
    return cipherArray.join("");
}