// Return an array where each element is the product of all other elements, without using division
const productExceptSelf = (nums) => {
    const result = new Array(nums.length).fill(1);

    let prefix = 1;
    for (let i = 0; i < nums.length; i++) {
        result[i] = prefix;
        prefix *= nums[i];
    }

    let suffix = 1;
    for (let i = nums.length - 1; i >= 0; i--) {
        result[i] *= suffix;
        suffix *= nums[i];
    }

    return result;
};

console.log(productExceptSelf([1, 2, 3, 4])); // [24, 12, 8, 6]
console.log(productExceptSelf([1, 2, 0, 4])); // [0, 0, 8, 0]
console.log(productExceptSelf([2, 3, 4, 5])); // [60, 40, 30, 24]
console.log(productExceptSelf([5])); // [1]
