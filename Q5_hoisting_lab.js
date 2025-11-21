"use strict";

// ============================================
// Q5 - Hoisting Lab: The Sequence Trap
// ============================================

console.log("=".repeat(60));
console.log("Q5 - HOISTING LAB: THE SEQUENCE TRAP");
console.log("=".repeat(60));

console.log("\n--- ORIGINAL CODE (BROKEN) ---\n");
console.log("This code has hoisting issues. Let's predict first:\n");

console.log("PREDICTION:");
console.log("-".repeat(60));
console.log("1. console.log(score) → undefined (var is hoisted, but not initialized)");
console.log("2. announce() → 'Game started' (function is fully hoisted)");
console.log("3. startGame() → ReferenceError (let is not hoisted like var)");
console.log("");

console.log("ACTUAL OUTPUT:");
console.log("-".repeat(60));

// BROKEN CODE (commented to prevent errors)
/*
console.log(score);  // undefined (hoisted but not initialized)
announce();          // "Game started" (function fully hoisted)
var score = 50;
function announce() { console.log("Game started"); }
let status = "ready";
startGame();         // ReferenceError: Cannot access 'status' before initialization
function startGame() {
    console.log(status);
}
*/

// Let's run a safe version to show the output
try {
    console.log("score = " + score); // undefined
} catch (e) {
    console.log("Error with score: " + e.message);
}

announce(); // Works fine

var score = 50;
function announce() { 
    console.log("Game started"); 
}

// This will cause error because 'status' is in temporal dead zone
try {
    let status = "ready";
    startGame();
    function startGame() {
        console.log(status);
    }
} catch (e) {
    console.log("Error with status: " + e.message);
}

console.log("\n" + "=".repeat(60));
console.log("HOISTING EXPLANATION");
console.log("=".repeat(60));

console.log(`
MEMORY STATE OF HOISTED ELEMENTS:
----------------------------------

1. var score:
   - DECLARATION is hoisted to the top
   - INITIALIZED with 'undefined'
   - ASSIGNMENT happens at line 50
   Memory: [score: undefined] → [score: 50]

2. function announce():
   - ENTIRE FUNCTION is hoisted
   - Can be called before its declaration
   Memory: [announce: function]

3. let status:
   - DECLARATION is hoisted
   - NOT INITIALIZED (Temporal Dead Zone)
   - Cannot access before line where it's declared
   Memory: [status: <uninitialized>] → [status: "ready"]

4. function startGame():
   - ENTIRE FUNCTION is hoisted
   - But it references 'status' which is in TDZ
   Memory: [startGame: function]
`);

console.log("\n" + "-".repeat(60));
console.log("--- FIXED CODE ---\n");

// FIXED VERSION
let fixedStatus = "ready";
let fixedScore = 50;

function fixedAnnounce() { 
    console.log("Game started"); 
}

function fixedStartGame() {
    console.log(fixedStatus);
}

console.log(fixedScore);     // 50
fixedAnnounce();             // "Game started"
fixedStartGame();            // "ready"

console.log("\n✓ Fixed! All declarations come before usage.\n");

console.log("-".repeat(60));
console.log("--- REWRITTEN WITH ARROW FUNCTIONS ---\n");

let arrowScore = 50;
let arrowStatus = "ready";

// Arrow functions are NOT hoisted
const arrowAnnounce = () => { 
    console.log("Game started with arrow"); 
};

const arrowStartGame = () => {
    console.log(arrowStatus);
};

console.log(arrowScore);     // 50
arrowAnnounce();             // "Game started with arrow"
arrowStartGame();            // "ready"

console.log("\n" + "=".repeat(60));
console.log("HOISTING DIFFERENCES");
console.log("=".repeat(60));

console.log(`
REGULAR FUNCTIONS vs ARROW FUNCTIONS:
--------------------------------------

1. Regular Function Declarations:
   function myFunc() { }
   - FULLY HOISTED (both declaration and definition)
   - Can be called BEFORE their declaration in code
   - Memory: [myFunc: function]

2. Arrow Functions (const/let):
   const myFunc = () => { }
   - NOT HOISTED like function declarations
   - Subject to Temporal Dead Zone (if using let/const)
   - Must be declared BEFORE calling
   - Memory: [myFunc: <uninitialized>] → [myFunc: arrow function]

3. Function Expressions (var):
   var myFunc = function() { }
   - Declaration hoisted with 'undefined'
   - Definition NOT hoisted
   - Memory: [myFunc: undefined] → [myFunc: function]
`);

console.log("=".repeat(60));
