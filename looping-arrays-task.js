// Step 1: Create an array of book titles
const bookTitles = [
"To Kill a Mockingbird",
"1984",
"The Lord of the Rings",
"Pride and Prejudice",
"The Great Gatsby"
];

// Step 2: Use a for loop to iterate through the array
for (let i = 0; i < bookTitles.length; i++) {
  // Step 3: Log each book with a number starting from 1
console.log(`${i + 1}. ${bookTitles[i]}`);
}
