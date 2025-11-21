// ============================================
// Q7: Closures - makeMultiplier
// ============================================

"use strict";

console.log("=== CLOSURES DEMONSTRATION ===\n");

/**
 * Function that returns another function (closure)
 * @param {number} multiplier - The multiplier value
 * @returns {Function} A function that multiplies by the multiplier
 */
function makeMultiplier(multiplier) {
    // This function is returned and forms a closure
    return function(number) {
        return number * multiplier;
    };
}

// Create different multiplier functions
console.log("--- Creating Multiplier Functions ---\n");

const double = makeMultiplier(2);
const triple = makeMultiplier(3);
const quadruple = makeMultiplier(4);
const times10 = makeMultiplier(10);

console.log("Testing double (multiplier = 2):");
console.log("double(5) =", double(5));     // 10
console.log("double(10) =", double(10));   // 20

console.log("\nTesting triple (multiplier = 3):");
console.log("triple(5) =", triple(5));     // 15
console.log("triple(10) =", triple(10));   // 30

console.log("\nTesting quadruple (multiplier = 4):");
console.log("quadruple(5) =", quadruple(5));   // 20
console.log("quadruple(7) =", quadruple(7));   // 28

console.log("\nTesting times10 (multiplier = 10):");
console.log("times10(5) =", times10(5));   // 50
console.log("times10(12) =", times10(12)); // 120

/*
HOW CLOSURE WORKS IN THIS EXAMPLE:

1. CLOSURE DEFINITION:
   - A closure is a function that has access to variables from its outer function
   - Even after the outer function has finished executing
   - The inner function "remembers" the environment in which it was created

2. IN THIS EXAMPLE:
   
   When we call: const triple = makeMultiplier(3);
   
   a) makeMultiplier(3) is executed
   b) The parameter 'multiplier' is set to 3
   c) A new function is created and returned
   d) This returned function forms a CLOSURE
   e) The closure "captures" and remembers the value of 'multiplier' (3)
   f) Even though makeMultiplier has finished, the returned function still has access to 'multiplier'

3. MEMORY PERSISTENCE:
   - Each call to makeMultiplier creates a new closure
   - Each closure has its own copy of the 'multiplier' variable
   - double has multiplier = 2
   - triple has multiplier = 3
   - They don't interfere with each other

4. EXECUTION FLOW:
   
   const triple = makeMultiplier(3);
   ↓
   makeMultiplier is called with multiplier = 3
   ↓
   Returns: function(number) { return number * 3; }
   ↓
   'triple' now holds this returned function
   ↓
   When we call triple(5):
   ↓
   It uses the captured 'multiplier' value (3)
   ↓
   Returns: 5 * 3 = 15

5. WHY IT'S USEFUL:
   - Creates specialized functions from generic ones
   - Maintains private state
   - No need for global variables
   - Each closure is independent
*/

console.log("\n=== DEMONSTRATING CLOSURE INDEPENDENCE ===\n");

console.log("Each multiplier function is independent:");
console.log("double(5) =", double(5));     // 10 (uses multiplier = 2)
console.log("triple(5) =", triple(5));     // 15 (uses multiplier = 3)
console.log("quadruple(5) =", quadruple(5)); // 20 (uses multiplier = 4)

console.log("\nAll use the same input (5) but produce different results");
console.log("because each closure remembers its own 'multiplier' value!");

// More practical examples
console.log("\n=== MORE CLOSURE EXAMPLES ===\n");

// Example 1: Counter
function createCounter() {
    let count = 0;
    return {
        increment: function() {
            count++;
            return count;
        },
        decrement: function() {
            count--;
            return count;
        },
        getCount: function() {
            return count;
        }
    };
}

const counter1 = createCounter();
console.log("Counter Example:");
console.log("Increment:", counter1.increment()); // 1
console.log("Increment:", counter1.increment()); // 2
console.log("Decrement:", counter1.decrement()); // 1
console.log("Get count:", counter1.getCount()); // 1

// Example 2: Private variables
function createBankAccount(initialBalance) {
    let balance = initialBalance;
    
    return {
        deposit: function(amount) {
            balance += amount;
            return `Deposited: ${amount}. New balance: ${balance}`;
        },
        withdraw: function(amount) {
            if (amount > balance) {
                return "Insufficient funds!";
            }
            balance -= amount;
            return `Withdrawn: ${amount}. New balance: ${balance}`;
        },
        getBalance: function() {
            return balance;
        }
    };
}

console.log("\nBank Account Example (Private Variable):");
const account = createBankAccount(1000);
console.log(account.deposit(500));    // Deposited: 500. New balance: 1500
console.log(account.withdraw(200));   // Withdrawn: 200. New balance: 1300
console.log("Balance:", account.getBalance()); // 1300
console.log("Direct access to balance:", account.balance); // undefined (private!)

/*
KEY POINTS ABOUT CLOSURES:

1. Closures give you access to an outer function's scope from an inner function
2. In JavaScript, closures are created every time a function is created
3. The inner function has access to:
   - Its own scope (variables defined within it)
   - Outer function's scope
   - Global scope

4. Common use cases:
   - Data privacy / encapsulation
   - Function factories
   - Callbacks and event handlers
   - Maintaining state in asynchronous operations

5. Memory consideration:
   - Closures keep variables in memory
   - Can lead to memory leaks if not managed properly
   - But in most cases, the benefits outweigh the cost
*/
