// Step 1: Declare a global variable
const globalMessage = "I am a global variable!";

// Step 2: Define a function with a local variable
function logLocalMessage() {
const localMessage = "I am a local variable!";

  // Step 3: Log both messages inside the function
  console.log(localMessage);    // Accessible here
  console.log(globalMessage);  // Also accessible here
}

// Step 4: Call the function
logLocalMessage();

// Step 5: Try to access the local variable outside the function
console.log(localMessage); // ❌ ReferenceError: localMessage is not defined
// ❗ This error occurs because localMessage is declared inside the function,
// so it only exists inside that function's scope. It cannot be accessed globally.
