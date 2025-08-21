// Randomly generated functions and variables

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const randomWords = ['apple', 'banana', 'cat', 'dog', 'elephant', 'fish', 'grape'];

function getRandomWord() {
    return randomWords[getRandomInt(0, randomWords.length - 1)];
}

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = getRandomInt(0, i);
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function generateRandomObject() {
    return {
        id: getRandomInt(1000, 9999),
        name: getRandomWord(),
        values: shuffleArray([...randomWords]).slice(0, getRandomInt(1, randomWords.length))
    };
}

console.log(generateRandomObject());