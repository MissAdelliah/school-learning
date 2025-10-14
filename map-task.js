// Step 1: Given array of product objects
const products = [
    { name: 'Laptop', price: 1200 },
    { name: 'Smartphone', price: 800 },
    { name: 'Headphones', price: 150 },
];

// Step 2: Use .map() to transform the array
const formattedProducts = products.map((product) => {
return `${product.name} costs $${product.price}`;
});

// Step 3: Log the new array to the console
console.log(formattedProducts);
