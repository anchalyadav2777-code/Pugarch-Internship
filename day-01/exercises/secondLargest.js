function findSecondLargest(arr) {
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (let num of arr) {
        if (num > largest) {
            secondLargest = largest;
            largest = num;
        } 
        else if (num > secondLargest && num < largest) {
            secondLargest = num;
        }
    }

    if (secondLargest === -Infinity) {
        return "Second-largest distinct number does not exist";
    }

    return secondLargest;
}

console.log(findSecondLargest([10, 25, 5, 40, 15]));
console.log(findSecondLargest([5, 5, 3]));