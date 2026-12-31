// Find the container with the most water that can be formed by two lines in an array of heights
const containerWithMostWater = (heights) => {
    let left = 0;
    let right = heights.length - 1;
    let maxArea = 0;

    while (left < right) {
        const width = right - left;
        const height = Math.min(heights[left], heights[right]);
        const area = width * height;

        if (area > maxArea) {
            maxArea = area;
        }

        if (heights[left] < heights[right]) {
            left++;
        } else {
            right--;
        }
    }

    return console.log(`Max water area of [${heights}]: ${maxArea}`);
}

containerWithMostWater([1, 8, 6, 2, 5, 4, 8, 3, 7]);
containerWithMostWater([1, 1]);
containerWithMostWater([4, 3, 2, 1, 4]);
containerWithMostWater([1, 2, 1]);
