// ============================
// Part 1: if / else if / else
// ============================

let temperature = 15; // You can change this to test other ranges

if (temperature <= 0) {
  console.log("It’s freezing!");
} else if (temperature >= 1 && temperature <= 15) {
  console.log("It’s cold.");
} else if (temperature >= 16 && temperature <= 25) {
  console.log("It’s pleasant.");
} else {
  console.log("It’s hot!");
}

// ============================
// Part 2: switch statement
// ============================

let userRole = "moderator"; // Try changing to "admin", "user", or something unexpected

switch (userRole) {
case "admin":
    console.log("Welcome, Admin!");
    break;
case "moderator":
    console.log("Welcome, Moderator!");
    break;
case "user":
    console.log("Welcome, User!");
    break;
default:
    console.log("Unknown role.");
    break;
}