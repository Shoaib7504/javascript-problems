// Find the longest palindromic substring in a string
const longestPalindrome = (s) => {
    if (s.length <= 1) {
        return s;
    }

    let start = 0;
    let maxLength = 1;

    const expandAroundCenter = (left, right) => {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        return right - left - 1;
    };

    for (let i = 0; i < s.length; i++) {
        const oddLength = expandAroundCenter(i, i);
        const evenLength = expandAroundCenter(i, i + 1);
        const length = Math.max(oddLength, evenLength);

        if (length > maxLength) {
            maxLength = length;
            start = i - Math.floor((length - 1) / 2);
        }
    }

    return s.slice(start, start + maxLength);
}

console.log(longestPalindrome("babad"));
console.log(longestPalindrome("cbbd"));
console.log(longestPalindrome("racecar"));
console.log(longestPalindrome("abcde"));
