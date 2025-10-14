// Step 1: Create the boolean variables
let productIsInStock = true;
let userHasCredit = true;

// Step 2: Check both conditions with &&
if (productIsInStock && userHasCredit) {
console.log("Order processed successfully");
} 
else {
console.log("Unable to process order. Please check stock and credit");
}
