// Declare the stockLevel variable and initialize it
let stockLevel = 50;

// Log the initial stock level
console.log("Initial stock level:", stockLevel);

// A new shipment arrives: add 25 to stockLevel
stockLevel += 25;
console.log("After receiving shipment, stock level:", stockLevel);

// A customer buys 10 items: subtract 10 from stockLevel
stockLevel -= 10;
console.log("After customer purchase, stock level:", stockLevel);

// A customer returns one item: increment stockLevel by 1
stockLevel++;
console.log("After return, final stock level:", stockLevel);
