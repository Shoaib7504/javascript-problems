// Capitalize the first letter of each word in a sentence
const capitalizeWords = (str) => {
    const capitalized = str
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    return console.log(`"${str}" capitalized: "${capitalized}"`);
};

capitalizeWords("hello world from javascript");
capitalizeWords("i love coding");
capitalizeWords("javascript is fun");
capitalizeWords("muse");
