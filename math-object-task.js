// Step 1: Create an array of possible 8-ball responses
const magic8BallResponses = [
"It is certain.",
"Ask again later.",
"My sources say no.",
"Yes definitely.",
"Outlook not so good."
];

// Step 2: Generate a random index
const randomIndex = Math.floor(Math.random() * magic8BallResponses.length);

// Step 3: Get a random response using the random index
const randomResponse = magic8BallResponses[randomIndex];

// Step 4: Display the selected response
console.log("🎱 Magic 8-Ball says:", randomResponse);
