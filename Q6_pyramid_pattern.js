"use strict";

// ============================================
// Q6 - Pyramid Pattern Generator
// ============================================

console.log("=".repeat(60));
console.log("Q6 - PYRAMID PATTERN GENERATOR");
console.log("=".repeat(60));

console.log("\n--- PATTERN WITH 'let' ---\n");

// Generate pyramid with 'let'
let rowsWithLet = 5; // User input (default = 5)

for (let i = 1; i <= rowsWithLet; i++) {
    let pattern = "";
    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }
    console.log(pattern);
}

console.log("\n" + "-".repeat(60));
console.log("--- PATTERN WITH 'var' ---\n");

// Generate pyramid with 'var'
var rowsWithVar = 5;

for (var i = 1; i <= rowsWithVar; i++) {
    var pattern = "";
    for (var j = 1; j <= i; j++) {
        pattern += "* ";
    }
    console.log(pattern);
}

console.log("\n" + "=".repeat(60));
console.log("OBSERVATION: var vs let");
console.log("=".repeat(60));

console.log(`
OUTPUT COMPARISON:
------------------
Both 'var' and 'let' produce the SAME output in this case:
*
* *
* * *
* * * *
* * * * *

However, their SCOPE behavior is different:

1. WITH 'let':
   - Variables 'i' and 'j' are BLOCK-SCOPED
   - They exist ONLY within the for loop block
   - After the loop ends, they are not accessible
   - Safer and prevents variable leakage

2. WITH 'var':
   - Variables 'i' and 'j' are FUNCTION-SCOPED
   - They exist in the entire function/global scope
   - After the loop ends, they are still accessible
   - Can cause unexpected behavior in complex code

DEMONSTRATION:
--------------
`);

// Show the difference
console.log("After loop with 'var':");
console.log("  i is accessible:", i); // This works with 'var'
console.log("  j is accessible:", j); // This works with 'var'

try {
    // This would fail with 'let' because it's block-scoped
    // Uncommenting this with 'let' would cause ReferenceError
    // console.log(letI); 
    console.log("\nWith 'let', variables would NOT be accessible here.");
} catch (e) {
    console.log("Error:", e.message);
}

console.log("\n" + "-".repeat(60));
console.log("--- PATTERN WITH USER INPUT ---\n");

// Function with user input parameter
function generatePyramid(rows) {
    console.log(`Generating pyramid with ${rows} rows:\n`);
    
    for (let i = 1; i <= rows; i++) {
        let pattern = "";
        for (let j = 1; j <= i; j++) {
            pattern += "* ";
        }
        console.log(pattern);
    }
}

// Test with different inputs
generatePyramid(3);

console.log("");
generatePyramid(7);

console.log("\n" + "=".repeat(60));
console.log("STRICT MODE BENEFITS");
console.log("=".repeat(60));

console.log(`
HOW "use strict" HELPS:
-----------------------

1. Catches undeclared variables:
   Without strict mode:
     for (i = 0; i < 5; i++) { }  // Creates global 'i'
   
   With strict mode:
     for (i = 0; i < 5; i++) { }  // Error: i is not defined

2. Forces proper variable declaration:
   Must use 'var', 'let', or 'const'

3. Prevents accidental overwrites:
   Loop variables must be explicitly declared

DEBUGGING STEPS:
----------------
1. Set breakpoint at line 16 (first for loop)
2. Step through with F10
3. Watch variables:
   - i: changes from 1 to 5
   - j: resets for each outer loop iteration
   - pattern: builds string with stars
4. Observe how 'let' creates new binding each iteration
5. Compare with 'var' behavior
`);

console.log("=".repeat(60));

/*
 * DEBUG SESSION TIPS:
 * 1. Set breakpoint on line 16
 * 2. Add 'i', 'j', and 'pattern' to Watch panel
 * 3. Use Step Over (F10) to see loop iterations
 * 4. Notice how variables are scoped differently with var vs let
 * 5. Check variable values after loop completion
 */
