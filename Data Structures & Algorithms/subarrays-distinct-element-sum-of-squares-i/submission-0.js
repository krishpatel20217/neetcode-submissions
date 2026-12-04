class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    sumCounts(nums) {
        let sum = 0;

        for (let i = 0; i < nums.length; i++) {
            const set = new Set();

            for (let j = i; j < nums.length; j++) {
                set.add(nums[j]);

                const distinct = set.size;

                sum += distinct * distinct;
            }
        }

        return sum;
    }
}
