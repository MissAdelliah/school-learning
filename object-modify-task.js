// Step 1: Create the product object
const product = {
name: "Laptop",
price: 1200
};

// Step 2: Log the initial product
console.log("Initial product:", product);

// Step 3: Update the price to 1000 (sale)
product.price = 1000;

// Step 4: Add a new property inStock and set it to true
product.inStock = true;

// Step 5: Add a description property
product.description = "A high-performance laptop suitable for work and gaming.";

// Step 6: Log the updated product object
console.log("Updated product:", product);

// Step 7: Delete the price property
delete product.price;

// Step 8: Log the final product to confirm deletion
console.log("Final product (price removed):", product);
