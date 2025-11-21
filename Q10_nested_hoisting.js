"use strict";

// ============================================
// Q10 - Nested Hoisting and Closures
// ============================================

console.log("=".repeat(60));
console.log("Q10 - NESTED HOISTING AND CLOSURES");
console.log("=".repeat(60));

console.log("\n--- PREDICTION ---\n");

console.log("What will be the output?\n");
console.log("PREDICTED OUTPUT:");
console.log("-".repeat(50));
console.log("1. First console.log(count) in outer: undefined");
console.log("2. Second console.log(count) in inner: undefined");
console.log("");
console.log("WHY?");
console.log("- Both 'count' variables are hoisted within their scope");
console.log("- But initialization happens at the line of assignment");
console.log("- Each function has its own 'count' in separate scope");

console.log("\n" + "-".repeat(60));
console.log("--- ACTUAL OUTPUT ---\n");

function outer() {
    console.log("outer(): count =", count);  // undefined (hoisted but not initialized)
    var count = 5;
    
    function inner() {
        console.log("inner(): count =", count);  // undefined (local count hoisted)
        var count = 10;
    }
    
    inner();
}

outer();

console.log("\n" + "=".repeat(60));
console.log("HOISTING EXPLANATION");
console.log("=".repeat(60));

console.log(`
MEMORY CONTEXTS AND HOISTING:
------------------------------

EXECUTION FLOW:
---------------

1. GLOBAL CONTEXT:
   Memory: [outer: function]
   
2. OUTER() EXECUTION CONTEXT:
   - Hoisting phase:
     Memory: [count: undefined, inner: function]
   - Execution phase:
     Line 1: console.log(count) → undefined
     Line 2: count = 5 → Memory: [count: 5]
     Line 3-6: inner function defined
     Line 7: inner() called
   
3. INNER() EXECUTION CONTEXT:
   - Hoisting phase:
     Memory: [count: undefined]
   - Execution phase:
     Line 1: console.log(count) → undefined (local count, not outer's 5)
     Line 2: count = 10 → Memory: [count: 10]

KEY POINTS:
-----------
✓ Each function creates its own execution context
✓ 'var' is hoisted to the top of its function scope
✓ Hoisted variables are initialized with 'undefined'
✓ The inner 'count' shadows the outer 'count'
✓ Each 'count' exists in separate memory space

SCOPE CHAIN:
------------
inner() → [count: 10]
  ↓
outer() → [count: 5]
  ↓
global → [outer: function]
`);

console.log("\n" + "-".repeat(60));
console.log("--- CONVERTED TO ARROW FUNCTIONS ---\n");

console.log("Testing with arrow function:\n");

function outerWithArrow() {
    console.log("outerWithArrow(): count =", count);
    var count = 5;
    
    // Arrow function inherits scope, but still has same hoisting behavior
    const inner = () => {
        console.log("inner (arrow): count =", count);  // Will use outer's count!
        var count = 10;  // But we declare local count, so it's hoisted
    };
    
    inner();
}

outerWithArrow();

console.log("\n" + "=".repeat(60));
console.log("ARROW FUNCTION BEHAVIOR");
console.log("=".repeat(60));

console.log(`
ARROW FUNCTIONS vs REGULAR FUNCTIONS:
--------------------------------------

1. REGULAR FUNCTION:
   function inner() {
     console.log(count);
     var count = 10;
   }
   
   - Creates its own execution context
   - Has its own 'count' variable
   - Hoisting works the same way
   - 'count' is undefined initially

2. ARROW FUNCTION:
   const inner = () => {
     console.log(count);
     var count = 10;
   }
   
   - Also creates execution context
   - Hoisting STILL works the same for 'var'
   - 'count' is still undefined initially
   - Main difference: 'this' binding (not relevant here)

3. ARROW WITH NO LOCAL VARIABLE:
   const inner = () => {
     console.log(count);  // No local 'count'
   }
   
   - Would access outer's 'count' (5)
   - No shadowing occurs
   - Uses closure to access outer scope
`);

console.log("\n" + "-".repeat(60));
console.log("--- DEMONSTRATION WITHOUT SHADOWING ---\n");

function outerNoShadow() {
    console.log("outerNoShadow(): count =", count);
    var count = 5;
    
    const innerNoShadow = () => {
        console.log("innerNoShadow (arrow): count =", count);  // Uses outer's count
        // No local count declared, so uses outer's
    };
    
    innerNoShadow();
    console.log("After inner(): count =", count);  // Still 5
}

outerNoShadow();

console.log("\n" + "=".repeat(60));
console.log("CALL STACK FLOW");
console.log("=".repeat(60));

console.log(`
CALL STACK EXECUTION:
---------------------

1. Initial State:
   [global execution context]

2. outer() called:
   [outer execution context]
   [global execution context]
   
   - 'count' hoisted → undefined
   - 'inner' function defined
   - console.log(count) → undefined
   - count = 5

3. inner() called:
   [inner execution context]
   [outer execution context]
   [global execution context]
   
   - 'count' hoisted → undefined
   - console.log(count) → undefined (local count)
   - count = 10

4. inner() completes:
   [outer execution context]
   [global execution context]
   
   - inner context popped off
   - inner's 'count' destroyed

5. outer() completes:
   [global execution context]
   
   - outer context popped off
   - outer's 'count' destroyed

DEBUG SESSION GUIDE:
--------------------
1. Set breakpoints at:
   - Line 18 (outer function start)
   - Line 19 (first console.log)
   - Line 22 (inner function start)
   - Line 23 (second console.log)

2. Watch variables:
   - count (observe which scope it belongs to)

3. Observe Call Stack panel:
   - See execution contexts stack up
   - Note when contexts are popped off

4. Step through (F10):
   - See how 'count' is undefined before assignment
   - Note separate memory for each 'count'
   - Watch scope changes in debug panel
`);

console.log("=".repeat(60));
