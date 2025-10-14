// Step 1: Raw string with extra spaces and underscores
const rawTags = "  javascript, web-dev, programming_fundamentals, fun_stuff   ";

// Step 2: Trim the whitespace
let cleanTags = rawTags.trim();

// Step 3: Replace underscores with hyphens
cleanTags = cleanTags.replaceAll("_", "-");

// Step 4: Split the string into an array using ", " as separator
const tagsArray = cleanTags.split(", ");

// Final Output
console.log(tagsArray);

["javascript", "web-dev", "programming-fundamentals", "fun-stuff"]
