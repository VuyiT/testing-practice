export function caesarCipher(string, shiftFactor) {
    const lowerAlpha = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
    const upperAlpha = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];

    const frontLetters = lowerAlpha.splice(0, shiftFactor);
    const shiftedLowerAlpha = lowerAlpha.concat(frontLetters);

    const frontUpper = upperAlpha.splice(0, shiftFactor);
    const shiftedUpperAlpha = upperAlpha.concat(frontUpper);

    const lowerAlphabet = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
    const upperAlphabet = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];

    const splitString = [...string];

    const finalEncryptedChars = [];

    for (const letter of splitString) {
        if (!letter.match(/[a-z]/i)) {
            finalEncryptedChars.push(letter);
            continue; 
        }

        let originalIndex;
        let shiftedLetter;

        if (letter === letter.toUpperCase()) {
            originalIndex = upperAlphabet.indexOf(letter);
            shiftedLetter = shiftedUpperAlpha[originalIndex];
        } 
        else {
            originalIndex = lowerAlphabet.indexOf(letter);
            shiftedLetter = shiftedLowerAlpha[originalIndex];
        }
        finalEncryptedChars.push(shiftedLetter);
    }
    return finalEncryptedChars.join("");
}