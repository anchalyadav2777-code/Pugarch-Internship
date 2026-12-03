function characterFrequency(str) {
    let frequency = {};

    for (let char of str) {
        if (char !== " ") {
            if (frequency[char]) {
                frequency[char]++;
            } else {
                frequency[char] = 1;
            }
        }
    }

    return frequency;
}

console.log(characterFrequency("hello"));
console.log(characterFrequency("anchal"));