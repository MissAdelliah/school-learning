// Step 1: Original standard function
function getGreeting(name) {
return 'Hello, ' + name + '!';
}

// Step 2: Arrow function version (with implicit return)
const greetingArrow = name => 'Hello, ' + name + '!';

// Step 3: Call the arrow function and log the result
console.log(greetingArrow("Ali")); // Output: Hello, Ali!
