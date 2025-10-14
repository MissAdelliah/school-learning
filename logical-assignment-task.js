// --- Part 1: Setting a default username using ||= ---
let username = null;

// If username is falsy (null, undefined, "", 0, false), assign "GuestUser"
username ||= "GuestUser";

console.log(username); // Output: "GuestUser"

// --- Part 2: Updating a title using &&= ---

let pageTitle = "Welcome to our site";

// If pageTitle is truthy, update it
pageTitle &&= "A new title for the page";

console.log(pageTitle); // Output: "A new title for the page"

let emptyTitle = "";

// This won't assign the new title because emptyTitle is falsy
emptyTitle &&= "A new title";

console.log(emptyTitle); // Output: "" (still empty)

let x = null;
x ||= "default"; // assigns "default" if x is falsy

let y = "hello";
y &&= "new"; // assigns "new" only because y is truthy


