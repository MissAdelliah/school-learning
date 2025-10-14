// Simulate rolling a dice until you get a 6

let diceRoll = 0;
let rollCount = 0;

while (diceRoll !== 6) {
// Generate a number between 1 and 6
diceRoll = Math.floor(Math.random() * 6) + 1;

// Increase the roll count
rollCount++;

// Log the result of this roll
console.log("Roll " + rollCount + ": You rolled a " + diceRoll);
}

// After the loop ends, print final message
console.log("It took " + rollCount + " rolls to get a 6.");
