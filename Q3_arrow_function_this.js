// ============================================
// Q3: Arrow Function and 'this' Keyword
// ============================================

"use strict";

console.log("=== ARROW FUNCTION vs NORMAL FUNCTION ===\n");

// Problem: Arrow function version
console.log("--- PROBLEM: Using Arrow Function ---");
const userArrow = {
    name: "Alice",
    showName: () => {
        console.log("Arrow function - this.name:", this.name);
        console.log("Arrow function - this:", this);
    }
};

userArrow.showName();
// Output: undefined
// Reason: Arrow functions don't have their own 'this' context

console.log("\n--- EXPLANATION ---");
console.log("Arrow functions do NOT have their own 'this' binding.");
console.log("They inherit 'this' from the parent scope (lexical scoping).");
console.log("In this case, 'this' refers to the global object, not the user object.");

// Solution: Normal function version
console.log("\n--- SOLUTION: Using Normal Function ---");
const userNormal = {
    name: "Bob",
    showName: function() {
        console.log("Normal function - this.name:", this.name);
        console.log("Normal function - this:", this);
    }
};

userNormal.showName();
// Output: "Bob"
// Reason: Normal functions have their own 'this' that refers to the object

// Alternative Solution: Using ES6 method shorthand
console.log("\n--- ALTERNATIVE: ES6 Method Shorthand ---");
const userShorthand = {
    name: "Charlie",
    showName() {
        console.log("Method shorthand - this.name:", this.name);
    }
};

userShorthand.showName();

/*
DETAILED EXPLANATION:

1. ARROW FUNCTIONS:
   - Do NOT have their own 'this' binding
   - Inherit 'this' from the enclosing lexical scope
   - Cannot be used as methods when you need to access object properties via 'this'

2. NORMAL FUNCTIONS:
   - Have their own 'this' binding
   - 'this' refers to the object that called the method
   - Perfect for object methods that need to access object properties

3. WHEN TO USE WHAT:
   - Use normal functions for object methods
   - Use arrow functions for callbacks, array methods, etc.
   - Arrow functions are great when you want to preserve 'this' from outer scope

EXAMPLE WHERE ARROW FUNCTIONS ARE USEFUL:
*/

console.log("\n--- Where Arrow Functions ARE Useful ---");
const person = {
    name: "Diana",
    hobbies: ["reading", "coding", "gaming"],
    showHobbies: function() {
        console.log(`${this.name}'s hobbies:`);
        
        // Arrow function here is GOOD - it inherits 'this' from showHobbies
        this.hobbies.forEach((hobby) => {
            console.log(`${this.name} likes ${hobby}`);
        });
    }
};

person.showHobbies();
