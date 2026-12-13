// Group words that are anagrams of each other
const groupAnagrams = (words) => {
    const groups = {};

    for (const word of words) {
        const key = word.toLowerCase().split("").sort().join("");
        if (!groups[key]) {
            groups[key] = [];
        }
        groups[key].push(word);
    }

    return console.log(`Anagram groups of [${words}]:`, Object.values(groups));
}

groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]);
groupAnagrams(["listen", "silent", "hello", "enlist"]);
groupAnagrams(["abc", "bca", "cab", "xyz"]);
groupAnagrams([""]);
