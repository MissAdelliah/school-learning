// Step 1: Copy the array of product objects
const products = [
{
    id: 1,
    name: 'Laptop',
    price: 1200,
},
{
    id: 2,
    name: 'Smartphone',
    price: 800,
},
{
    id: 3,
    name: 'Headphones',
    price: 150,
},
];

// Step 2: Access and log the name of the second product (index 1)
console.log("Second product name:", products[1].name); // Output: Smartphone

// Step 3: Access and log the price of the third product (index 2)
console.log("Price of third product:", products[2].price); // Output: 150

// Step 4: Loop through the array and log each product's name and price
for (let i = 0; i < products.length; i++) {
const product = products[i];
console.log(`Product: ${product.name}, Price: ${product.price}`);
}
