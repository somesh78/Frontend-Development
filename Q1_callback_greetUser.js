// ============================================
// Q1: Callback Function - greetUser
// ============================================

"use strict";

// Callback function to show end message
function showEndMessage() {
    console.log("Welcome to the course!");
}

// Main function that accepts a callback
function greetUser(name, callback) {
    console.log(`Hello ${name}`);
    
    // Execute the callback function
    callback();
}

// Demonstrate callback flow
console.log("=== CALLBACK FLOW DEMONSTRATION ===\n");

// Call greetUser with name and callback
greetUser("Alice", showEndMessage);

console.log("\n--- Second Example ---\n");

greetUser("Bob", showEndMessage);

console.log("\n--- Using Anonymous Callback ---\n");

// You can also pass an anonymous function as callback
greetUser("Charlie", function() {
    console.log("Great to have you here!");
});

console.log("\n--- Using Arrow Function as Callback ---\n");

// Or use an arrow function
greetUser("Diana", () => {
    console.log("Let's start learning!");
});

/*
EXPLANATION OF CALLBACK FLOW:
1. greetUser() is called with a name and a callback function
2. It prints "Hello <name>"
3. Then it executes the callback function that was passed
4. The callback function runs and prints its message
5. This demonstrates asynchronous/flexible programming patterns
*/
