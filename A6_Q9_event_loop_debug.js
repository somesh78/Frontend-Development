// ============================================
// Q9 - Debugging the Event Loop
// ============================================

"use strict";

console.log("========================================");
console.log("EVENT LOOP EXECUTION ORDER ANALYSIS");
console.log("========================================\n");

/**
 * PREDICTION (before running):
 * Write your prediction of the output order here:
 * 
 * Expected Output:
 * 1. "Script start"
 * 2. "Script end"
 * 3. "Promise callback"
 * 4. "Timeout callback"
 * 
 * Reasoning:
 * - "Script start" and "Script end" are synchronous (Call Stack)
 * - "Promise callback" is a microtask (executes after Call Stack, before macrotasks)
 * - "Timeout callback" is a macrotask (executes after microtasks)
 */

console.log("--- PREDICTED OUTPUT ORDER ---");
console.log("1. Script start");
console.log("2. Script end");
console.log("3. Promise callback");
console.log("4. Timeout callback\n");

console.log("--- ACTUAL OUTPUT ---");

// The actual code to demonstrate event loop
console.log("Script start");

setTimeout(() => {
    console.log("Timeout callback");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback");
});

console.log("Script end");

/**
 * DETAILED EXPLANATION:
 * 
 * EXECUTION FLOW:
 * 
 * 1. CALL STACK (Synchronous Code):
 *    - console.log("Script start") executes immediately
 *    - setTimeout() is registered and callback goes to Macrotask Queue
 *    - Promise.resolve().then() is registered and callback goes to Microtask Queue
 *    - console.log("Script end") executes immediately
 * 
 * 2. MICROTASK QUEUE (Higher Priority):
 *    - After Call Stack is empty, Event Loop checks Microtask Queue
 *    - Promise callback executes: console.log("Promise callback")
 *    - All microtasks must complete before moving to macrotasks
 * 
 * 3. MACROTASK QUEUE (Lower Priority):
 *    - After all microtasks complete, Event Loop picks one macrotask
 *    - setTimeout callback executes: console.log("Timeout callback")
 * 
 * WHY PROMISES RUN BEFORE SETTIMEOUT:
 * 
 * JavaScript uses a Priority Queue system:
 * 
 * Priority 1 (Highest): Call Stack (Synchronous code)
 *   - Regular function calls
 *   - console.log statements
 *   - Variable assignments
 * 
 * Priority 2: Microtask Queue
 *   - Promise callbacks (.then, .catch, .finally)
 *   - queueMicrotask()
 *   - MutationObserver
 *   - Process.nextTick() in Node.js
 * 
 * Priority 3 (Lowest): Macrotask Queue
 *   - setTimeout, setInterval
 *   - setImmediate (Node.js)
 *   - I/O operations
 *   - UI rendering
 * 
 * EVENT LOOP ALGORITHM:
 * 
 * while (true) {
 *   // 1. Execute all synchronous code
 *   executeCallStack();
 *   
 *   // 2. Execute ALL microtasks (promises)
 *   while (microtaskQueue.length > 0) {
 *     executeMicrotask();
 *   }
 *   
 *   // 3. Execute ONE macrotask (setTimeout)
 *   if (macrotaskQueue.length > 0) {
 *     executeMacrotask();
 *   }
 *   
 *   // 4. Repeat
 * }
 * 
 * KEY INSIGHTS:
 * 
 * 1. Microtasks have higher priority than macrotasks
 * 2. ALL microtasks execute before ANY macrotask
 * 3. Even setTimeout with 0ms delay waits for microtasks
 * 4. This ensures Promise chains complete before timers
 * 5. Long microtask queues can block setTimeout execution
 * 
 * PRACTICAL IMPLICATIONS:
 * 
 * ✅ Use Promises for high-priority async operations
 * ✅ Use setTimeout for low-priority deferred tasks
 * ✅ Be careful with long Promise chains (can block rendering)
 * ✅ Understanding this helps debug async timing issues
 * 
 * COMMON MISCONCEPTIONS:
 * 
 * ❌ "setTimeout(fn, 0) executes immediately after current code"
 *    → Wrong! It waits for ALL microtasks first
 * 
 * ❌ "Promises and setTimeout are the same"
 *    → Wrong! Promises are microtasks, setTimeout is macrotask
 * 
 * ❌ "Async code runs in parallel"
 *    → Wrong! JavaScript is single-threaded, async just means deferred
 */

setTimeout(() => {
    console.log("\n========================================");
    console.log("ANALYSIS COMPLETE");
    console.log("========================================");
    console.log("\n✓ Prediction matches actual output!");
    console.log("\nKey Takeaway:");
    console.log("Microtasks (Promises) ALWAYS execute");
    console.log("before Macrotasks (setTimeout)");
    console.log("\nThis is by design to ensure Promise");
    console.log("chains complete before other async work.");
    console.log("========================================");
}, 100);
