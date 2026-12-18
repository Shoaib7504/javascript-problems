// Find the length of the longest consecutive sequence in an unsorted array
const longestConsecutive = (nums) => {
    const numSet = new Set(nums);
    let longest = 0;

    for (const num of numSet) {
        // Only start counting from the beginning of a sequence
        if (!numSet.has(num - 1)) {
            let currentNum = num;
            let currentLength = 1;

            while (numSet.has(currentNum + 1)) {
                currentNum++;
                currentLength++;
            }

            if (currentLength > longest) {
                longest = currentLength;
            }
        }
    }

    return console.log(`Longest consecutive sequence in [${nums}]: ${longest}`);
}

longestConsecutive([100, 4, 200, 1, 3, 2]);
longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]);
longestConsecutive([9, 1, 4, 7, 3, -1, 0, 5, 8, -1, 6]);
longestConsecutive([]);
