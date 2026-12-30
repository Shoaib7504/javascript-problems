// Find the majority element that appears more than n / 2 times in an array
const majorityElement = (nums) => {
    let candidate = null;
    let count = 0;

    for (const num of nums) {
        if (count === 0) {
            candidate = num;
            count = 1;
        } else if (num === candidate) {
            count++;
        } else {
            count--;
        }
    }

    return console.log(`Majority element of [${nums}]: ${candidate}`);
}

majorityElement([3, 2, 3]);
majorityElement([2, 2, 1, 1, 1, 2, 2]);
majorityElement([5, 5, 5, 5, 1, 2, 3]);
majorityElement([7]);
