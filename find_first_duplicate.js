// Find the first element that appears more than once in an array
const findFirstDuplicate = (arr) => {
    const seen = new Set();
    for (const item of arr) {
        if (seen.has(item)) {
            return console.log(`First duplicate in [${arr}]: ${item}`);
        }
        seen.add(item);
    }
    return console.log(`No duplicate found in [${arr}]`);
};

findFirstDuplicate([2, 5, 1, 2, 3, 5, 1]);
findFirstDuplicate(["a", "b", "c", "a"]);
findFirstDuplicate([1, 2, 3, 4]);
findFirstDuplicate([5, 5]);
