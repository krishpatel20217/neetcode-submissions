class Solution {
    /**
     * @param {string} num
     * @return {string}
     */
    largestGoodInteger(num) {
        if(num.length===0){
            return ""
        }
        let ans = "";
        for(let i=0 ;i<num.length-2;i++){
            let curr =num.slice(i,i+3);
            if(curr[0]===curr[1] && curr[0]===curr[2] && (ans===""||curr>ans)){
                ans = curr;
            }
        }
        return ans;
    }
}
