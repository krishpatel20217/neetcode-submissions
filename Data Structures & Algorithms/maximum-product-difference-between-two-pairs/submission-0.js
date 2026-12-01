class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProductDifference(nums) {
        let w = 0;
        let x = 0;
        let y = Infinity;
        let z = Infinity;

        for (let i = 0; i < nums.length; i++) {

            // Find two largest numbers
            if (nums[i] > w) {
                x = w;
                w = nums[i];
            } else if (nums[i] > x) {
                x = nums[i];
            }

            // Find two smallest numbers
            if (nums[i] < y) {
                z = y;
                y = nums[i];
            } else if (nums[i] < z) {
                z = nums[i];
            }
        }

        return (w * x) - (y * z);
    }
}