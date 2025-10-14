// Generate a random number between 1 and 100
const secretNumber = Math.floor(Math.random() * 100) + 1;
// console.log(secretNumber); // <-- Uncomment for testing

let playerGuess = 0;
let attempts = 0;

// Game loop
while (playerGuess !== secretNumber) {
playerGuess = parseInt(prompt("Guess a number between 1 and 100"));

// Check for NaN (if user enters invalid input)
if (isNaN(playerGuess)) {
console.log("Please enter a valid number!");
continue;
}

attempts++;

if (playerGuess > secretNumber) {
console.log("Too high!");
} else if (playerGuess < secretNumber) {
console.log("Too low!");
} else {
console.log(`🎉 Congratulations! You guessed the number in ${attempts} attempt(s).`);
}
}

//did not work, fix another time