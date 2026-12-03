function findCommonElements(arr1, arr2) {
    let result = [];

    for (let num of arr1) {
        if (arr2.includes(num) && !result.includes(num)) {
            result.push(num);
        }
    }

    return result;
}

console.log(findCommonElements(
    [1, 2, 3, 4, 5],
    [3, 4, 5, 6, 7]
));

console.log(findCommonElements(
    [10, 20, 30],
    [20, 30, 40]
));