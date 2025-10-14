// Step 1: Original string inputs from user
const priceString1 = "15.75";
const priceString2 = "25.50";

// Step 2: Convert strings to numbers using parseFloat
const priceNumber1 = parseFloat(priceString1);
const priceNumber2 = parseFloat(priceString2);

// Step 3: Calculate the total price
const totalPrice = priceNumber1 + priceNumber2;

// Step 4: Format the total to 2 decimal places for display
const formattedPrice = totalPrice.toFixed(2);

// Final output
console.log("The total formatted price is: $" + formattedPrice);
