// ============================================
// Q2 - Task Scheduler: Micro vs Macro Challenge
// ============================================

"use strict";

/**
 * This program demonstrates the order of execution in JavaScript Event Loop
 * 
 * Order of execution:
 * 1. Synchronous code (Call Stack) - executes immediately
 * 2. Microtasks (Promise callbacks) - executed after current script but before macrotasks
 * 3. Macrotasks (setTimeout, setInterval) - executed after microtasks
 */

console.log("========================================");
console.log("EVENT LOOP DEMONSTRATION");
console.log("========================================\n");

// 1. First synchronous log
console.log("1. Start");

// 2. Add a macrotask (setTimeout)
// This will be queued in the Macrotask Queue
// Executes AFTER all microtasks are complete
setTimeout(() => {
    console.log("4. setTimeout callback (Macrotask)");
}, 0);

// 3. Add a microtask (Promise)
// This will be queued in the Microtask Queue
// Executes BEFORE macrotasks, even if setTimeout has 0ms delay
Promise.resolve()
    .then(() => {
        console.log("3. Promise.then() callback (Microtask)");
    });

// 4. Another synchronous log
// Executes immediately as part of the main script
console.log("2. Synchronous log");

// 5. Last synchronous log
console.log("5. End");

/**
 * EXPLANATION:
 * 
 * Why do microtasks run before macrotasks?
 * 
 * JavaScript Event Loop has multiple task queues:
 * 
 * 1. Call Stack - Synchronous code executes here first
 *    Output: "Start", "Synchronous log", "End"
 * 
 * 2. Microtask Queue (Higher Priority)
 *    - Promise callbacks (.then, .catch, .finally)
 *    - queueMicrotask()
 *    - MutationObserver callbacks
 *    Output: "Promise.then() callback (Microtask)"
 * 
 * 3. Macrotask Queue (Lower Priority)
 *    - setTimeout, setInterval
 *    - setImmediate (Node.js)
 *    - I/O operations
 *    Output: "setTimeout callback (Macrotask)"
 * 
 * EXECUTION FLOW:
 * Step 1: Execute all synchronous code in Call Stack
 * Step 2: Check Microtask Queue and execute ALL microtasks
 * Step 3: Execute ONE macrotask from Macrotask Queue
 * Step 4: Repeat Step 2 and 3 until both queues are empty
 * 
 * This is why Promise callbacks execute BEFORE setTimeout,
 * even when setTimeout has 0ms delay!
 */

console.log("\n========================================");
console.log("Check the execution order above!");
console.log("Microtasks always run before Macrotasks");
console.log("========================================");
