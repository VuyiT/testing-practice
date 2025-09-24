export function reverseString(string) {
    const lowerCaseString = string.toLowerCase();
    const splitString = [...lowerCaseString];
    const reversedString = splitString.reverse().join("");
    return reversedString;
}