// Step 1: Create an array of attendees
const attendees = ["Alice", "Bob", "Dana"];

// Step 2: Log the number of attendees using .length
console.log("There are " + attendees.length + " people attending the event.");

// Step 3: Add "Charlie" to the end using push()
attendees.push("Charlie");

// Step 4: Confirm Charlie was added
console.log("Updated attendees list:", attendees);

// Step 5: Log the new total count
console.log("There are now " + attendees.length + " people attending the event.");

// Step 6: Remove the last attendee using pop() and store it
const removedAttendee = attendees.pop();

// Step 7: Log a message about the removed attendee
console.log(removedAttendee + " can no longer attend.");

// Step 8: Log the final attendees list
console.log("Final attendees list:", attendees);
