// --- Setup: Empty todo list array ---
const todoList = [];

// --- Function to add a to-do item ---
function addTodo(text) {
  const todo = {
    text: text,
    completed: false,
  };
  todoList.push(todo);
}

// --- Function to display all to-dos ---
function displayTodos() {
  console.log("Your To-Do List:");
  for (let i = 0; i < todoList.length; i++) {
    const todo = todoList[i];
    if (todo.completed) {
      console.log(`[x] ${todo.text}`);
    } else {
      console.log(`[ ] ${todo.text}`);
    }
  }
  console.log(); // adds a blank line for better readability
}

// --- Function to mark a to-do as complete ---
function markAsComplete(index) {
  if (index >= 0 && index < todoList.length) {
    todoList[index].completed = true;
  } else {
    console.log("Invalid index. Please choose a valid task number.");
  }
}

// --- Using the app ---
// Step 1: Add some to-do items
addTodo("Buy groceries");
addTodo("Finish JavaScript homework");
addTodo("Read a book");
addTodo("Go for a walk");

// Step 2: Display all to-dos
displayTodos();

// Step 3: Mark the second task as complete (index 1)
markAsComplete(1);

// Step 4: Display all to-dos again to show the change
displayTodos();
