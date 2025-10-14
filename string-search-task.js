// Step 1: Define the URL string
const url = "https://www.example.com/profile";

// Step 2: Check if the URL starts with "https://"
if (url.startsWith("https://")) {
console.log("This is a secure URL.");
}

// Step 3: Extract the domain name using .slice()
const domain = url.slice(8); // Starts after "https://"
console.log(domain);
