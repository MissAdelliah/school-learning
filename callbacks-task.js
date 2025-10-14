// Step 1: Define the calculator function with a callback
function calculator(num1, num2, operationCallback) {
const result = operationCallback(num1, num2);
console.log(`The result is: ${result}`);
}

// Step 2: Define the callback functions
function add(a, b) {
return a + b;
}

function subtract(a, b) {
return a - b;
}

// Step 3: Use the calculator with different callbacks
calculator(10, 5, add);       // Expected output: The result is: 15
calculator(10, 5, subtract);  // Expected output: The result is: 5
