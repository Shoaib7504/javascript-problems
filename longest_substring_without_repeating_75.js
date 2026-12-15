// Find the longest substring without repeating characters
const longestSubstringWithoutRepeating = (str) => {
    const lastSeen = {};
    let start = 0;
    let longest = "";

    for (let end = 0; end < str.length; end++) {
        const char = str[end];

        if (lastSeen[char] !== undefined && lastSeen[char] >= start) {
            start = lastSeen[char] + 1;
        }

        lastSeen[char] = end;

        const current = str.slice(start, end + 1);
        if (current.length > longest.length) {
            longest = current;
        }
    }

    return console.log(`Longest substring without repeating characters in "${str}": "${longest}" (length ${longest.length})`);
}

longestSubstringWithoutRepeating("abcabcbb");
longestSubstringWithoutRepeating("bbbbb");
longestSubstringWithoutRepeating("pwwkew");
longestSubstringWithoutRepeating("");
