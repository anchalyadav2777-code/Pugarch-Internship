function findMissingNumber(arr, n) {
    let expectedSum = (n * (n + 1)) / 2;
    let actualSum = 0;

    for (let num of arr) {
        actualSum += num;
    }

    return expectedSum - actualSum;
}

console.log(findMissingNumber([1, 2, 4, 5], 5));
console.log(findMissingNumber([
    1, 3, 4, 5, 6], 6));