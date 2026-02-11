def find_highest(nums):
    highest = 0
    for n in nums:
        if n > highest:
            highest = n 
    return highest

print(find_highest([-5, -2, -10]))