// ============================================
// Q4 - Debugging Mystery
// ============================================

console.log("=".repeat(60));
console.log("Q4 - DEBUGGING MYSTERY");
console.log("=".repeat(60));

console.log("\n--- BROKEN CODE (with strict mode) ---\n");

// BROKEN VERSION - This will throw an error
/*
"use strict";
function showMessage() {
    greeting = "Welcome"; // undeclared variable
    console.log(greeting);
}
showMessage();
*/

console.log("Commented out to prevent error. Uncomment to see the error:");
console.log('Error: "greeting is not defined"');
console.log("\nREASON:");
console.log("In strict mode, you cannot use undeclared variables.");
console.log("The variable 'greeting' is assigned without being declared with var, let, or const.");

console.log("\n" + "-".repeat(60));
console.log("--- FIXED CODE ---\n");

// FIXED VERSION
"use strict";

function showMessage() {
    // Properly declare the variable before use
    let greeting = "Welcome"; // Now declared with 'let'
    console.log(greeting);
}

showMessage();

console.log("\n" + "=".repeat(60));
console.log("EXPLANATION");
console.log("=".repeat(60));

console.log(`
HOW STRICT MODE CHANGED BEHAVIOR:
-----------------------------------

1. WITHOUT STRICT MODE:
   - Undeclared variables automatically become global variables
   - JavaScript creates a global 'greeting' variable implicitly
   - This can lead to bugs and unexpected behavior
   - Code runs without errors (but with bad practices)

2. WITH STRICT MODE:
   - Undeclared variables throw ReferenceError
   - Forces developers to explicitly declare all variables
   - Prevents accidental global variable creation
   - Makes code more secure and maintainable

3. SCOPE DECLARATION RULES:
   - Variables must be declared with var, let, or const
   - 'let' and 'const' have block scope
   - 'var' has function scope
   - Strict mode enforces these rules strictly

4. THE FIX:
   - Added 'let greeting = "Welcome";' 
   - Variable is now properly declared in function scope
   - No error thrown, code executes successfully

DEBUGGING TIPS:
---------------
1. Set a breakpoint at the function call: showMessage()
2. Add 'greeting' to the watch variables
3. Step through the code and observe:
   - Call stack showing showMessage() execution
   - Variable 'greeting' appearing in local scope
   - Value assignment happening
4. Notice how the variable stays in function scope
`);

console.log("=".repeat(60));

/*
 * TO DEBUG IN VS CODE:
 * 1. Set breakpoint on line 30 (showMessage function)
 * 2. Right-click and select "Debug: Start Debugging"
 * 3. Add 'greeting' to Watch panel
 * 4. Observe the call stack panel
 * 5. Step through (F10) to see variable initialization
 */
