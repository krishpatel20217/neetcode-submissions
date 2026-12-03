class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    maxScore(s) {
        let rightOnes = 0;
        let leftZeros = 0;
        let maxans = 0;
        for(let i=0;i<s.length;i++){
            if(s[i]==="1"){
                rightOnes++
            }
        }
        for(let i=0;i<s.length-1;i++){
            if(s[i]==="0"){
                leftZeros++
            }else{
                rightOnes--
            }
            let ans = leftZeros+rightOnes;
            maxans = Math.max(maxans,ans);
        }
        return maxans;
    }
}
