// ============================================
// Q8 - Strict Mode Showdown
// ============================================

console.log("=".repeat(60));
console.log("Q8 - STRICT MODE SHOWDOWN");
console.log("=".repeat(60));

console.log("\n--- ORIGINAL CODE (WITHOUT STRICT MODE) ---\n");

// WITHOUT STRICT MODE - This code has multiple issues
console.log("Running without strict mode:\n");

function demoWithoutStrict(a, a) {  // Duplicate parameter names
    total = 10;                      // Undeclared global variable
    console.log("  Parameter 'a' value:", a);  // Which 'a'?
    console.log("  Total:", total);
    // delete total;                 // Delete on variable (commented out - not allowed in strict mode)
    console.log("  Variable 'total' exists:", typeof total !== 'undefined');
}

demoWithoutStrict(5, 10);

console.log("\nOBSERVATIONS WITHOUT STRICT MODE:");
console.log("-".repeat(60));
console.log("✓ Duplicate parameters allowed (second 'a' = 10 is used)");
console.log("✓ Undeclared variable 'total' becomes global");
console.log("✓ Delete operator on variable works");
console.log("✓ No errors thrown - code runs with bad practices");

console.log("\n" + "-".repeat(60));
console.log("--- TESTING WITH STRICT MODE ---\n");

console.log("Attempting to run with strict mode:\n");

// WITH STRICT MODE - This will throw errors
try {
    eval(`
        "use strict";
        function demoWithStrict(a, a) {  // Error: Duplicate parameter names
            total = 10;                   // Error: Undeclared variable
            delete total;                 // Error: Delete on variable
        }
        demoWithStrict(5, 10);
    `);
} catch (error) {
    console.log("  ✗ ERROR:", error.message);
}

console.log("\nEXPLANATION:");
console.log("-".repeat(60));
console.log(`
ERRORS IN STRICT MODE:
----------------------

1. DUPLICATE PARAMETERS:
   function demo(a, a) { }
   
   Why Illegal:
   - Creates ambiguity: which 'a' to use?
   - Makes debugging difficult
   - Can lead to unexpected behavior
   
2. UNDECLARED VARIABLES:
   total = 10;  // No var, let, or const
   
   Why Illegal:
   - Creates implicit global variables
   - Pollutes global namespace
   - Hard to track variable scope
   - Typos become hidden bugs
   
3. DELETE ON VARIABLES:
   delete total;
   
   Why Illegal:
   - Delete is for object properties only
   - Deleting variables is confusing behavior
   - Can cause performance issues
   - Not allowed in strict mode for clarity
`);

console.log("\n" + "=".repeat(60));
console.log("CORRECT ES6 VERSION");
console.log("=".repeat(60));

console.log("\n--- FIXED CODE ---\n");

"use strict";

// ES6 Correct Version
function demoCorrect(a, b) {  // Different parameter names
    let total = 10;           // Properly declared with let
    console.log("  Parameter 'a':", a);
    console.log("  Parameter 'b':", b);
    console.log("  Total:", total);
    
    // If you need to delete, use an object
    const data = { total: 10 };
    console.log("  Before delete, data.total:", data.total);
    delete data.total;        // This is allowed - deleting object property
    console.log("  After delete, data.total:", data.total);
}

demoCorrect(5, 10);

console.log("\n" + "=".repeat(60));
console.log("DIFFERENCES SUMMARY");
console.log("=".repeat(60));

console.log(`
┌─────────────────────────┬──────────────────┬──────────────────┐
│ Feature                 │ Without Strict   │ With Strict      │
├─────────────────────────┼──────────────────┼──────────────────┤
│ Duplicate Parameters    │ Allowed          │ SyntaxError      │
│ Undeclared Variables    │ Creates Global   │ ReferenceError   │
│ Delete Variable         │ Allowed (fails)  │ SyntaxError      │
│ Octal Literals (077)    │ Allowed          │ SyntaxError      │
│ with statement          │ Allowed          │ SyntaxError      │
│ eval scope              │ Can leak         │ Contained        │
│ this in functions       │ global object    │ undefined        │
└─────────────────────────┴──────────────────┴──────────────────┘

WHY USE STRICT MODE?
--------------------
✓ Catches common coding mistakes
✓ Prevents unsafe actions
✓ Disables confusing features
✓ Makes code more secure
✓ Enables better optimization
✓ Prepares code for future JavaScript versions

ES6 BEST PRACTICES:
-------------------
1. Always use "use strict"
2. Use 'let' and 'const' instead of 'var'
3. Give unique names to parameters
4. Declare all variables before use
5. Use object properties for deletable data
6. Avoid eval() when possible
7. Use arrow functions for lexical 'this'
`);

console.log("=".repeat(60));

// Additional demonstrations
console.log("\n--- ADDITIONAL STRICT MODE FEATURES ---\n");

"use strict";

// 1. 'this' in functions
console.log("1. 'this' in regular function:");
function regularFunc() {
    console.log("  'this' is:", this);  // undefined in strict mode
}
regularFunc();

// 2. Reserved words
console.log("\n2. Future reserved words protected:");
console.log("  Words like 'implements', 'interface', 'package' cannot be used as variable names");

// 3. Writing to read-only properties
console.log("\n3. Read-only properties protected:");
try {
    const obj = {};
    Object.defineProperty(obj, "readOnly", { value: 42, writable: false });
    obj.readOnly = 100;  // Silent fail without strict, error with strict
    console.log("  ✗ This would fail in strict mode");
} catch (e) {
    console.log("  Error:", e.message);
}

console.log("\n" + "=".repeat(60));
