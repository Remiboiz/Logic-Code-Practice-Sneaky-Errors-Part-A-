function findHighest(nums) {
    let highest = nums[0];

    for (let n of nums) {
        if (n > highest){
            highest = n;
        }
    }
    return highest;
}

console.log(findHighest([3,7,2,9]));