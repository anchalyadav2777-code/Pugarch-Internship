function removeDuplicates(arr) {
    let result = [];

    for (let num of arr) {
        if (!result.includes(num)) {
            result.push(num);
        }
    }

    return result;
}

console.log(removeDuplicates([1, 2, 3, 2, 4, 1, 5]));
console.log(removeDuplicates([10, 10, 20, 30, 20]));