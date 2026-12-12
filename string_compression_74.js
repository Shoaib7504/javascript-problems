// Compress a string by counting consecutive repeated characters (run-length encoding)
const compressString = (str) => {
    if (str.length === 0) {
        return console.log(`Compressed "": ""`);
    }

    let result = "";
    let count = 1;

    for (let i = 1; i < str.length; i++) {
        if (str[i] === str[i - 1]) {
            count++;
        } else {
            result += str[i - 1] + count;
            count = 1;
        }
    }
    result += str[str.length - 1] + count;

    return console.log(`Compressed "${str}": "${result}"`);
}

compressString("aaabbbcc");
compressString("abcd");
compressString("aabcccccaaa");
compressString("zzzz");
