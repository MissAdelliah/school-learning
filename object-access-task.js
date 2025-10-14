// Step 1: Copy the movie object
const movie = {
title: 'Inception',
director: 'Christopher Nolan',
'release year': 2010,
rating: 8.8,
};

// Step 2: Access title using dot notation
console.log("Title:", movie.title); // Output: "Inception"

// Step 3: Access director using dot notation
console.log("Director:", movie.director); // Output: "Christopher Nolan"

// Step 4: Access 'release year' using bracket notation
console.log("Release Year:", movie['release year']); // Output: 2010

// Step 5: Access property using a variable and bracket notation
let propToAccess = 'rating';
console.log("Rating:", movie[propToAccess]); // Output: 8.8
