// Reverse the order of words in a sentence
const reverseWords = (str) => {
    const reversed = str.split(" ").reverse().join(" ");
    return console.log(`"${str}" reversed: "${reversed}"`);
};

reverseWords("hello world from javascript");
reverseWords("I love coding");
reverseWords("one two three four");
reverseWords("Muse");
