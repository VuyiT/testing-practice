export function capitalize(string) {
    const splitString = string.toLowerCase().split(" ");
    const capitalizedString = splitString.map(word => {
        return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(" ");
    return capitalizedString;
}
