// Find the k most frequent elements in an array
const topKFrequent = (nums, k) => {
    const frequency = {};

    for (const num of nums) {
        frequency[num] = (frequency[num] || 0) + 1;
    }

    const result = Object.keys(frequency)
        .map(Number)
        .sort((a, b) => frequency[b] - frequency[a])
        .slice(0, k);

    return console.log(`Top ${k} frequent elements of [${nums}]: [${result}]`);
}

topKFrequent([1, 1, 1, 2, 2, 3], 2);
topKFrequent([4, 4, 5, 5, 5, 6], 1);
topKFrequent([7, 7, 8, 8, 9, 9, 9], 3);
topKFrequent([10], 1);
