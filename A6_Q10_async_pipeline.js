// ============================================
// Q10 - The Final Delivery: Async Pipeline Debugger
// ============================================

"use strict";

console.log("========================================");
console.log("🍕 FOOD DELIVERY SIMULATION");
console.log("========================================\n");

/**
 * Helper function to get random delay between 1-2 seconds
 */
function getRandomDelay() {
    return Math.random() * 1000 + 1000;
}

/**
 * Step 1: Take Order
 * Customer places an order through the app
 */
function takeOrder() {
    return new Promise((resolve, reject) => {
        const delay = getRandomDelay();
        
        // Event Loop: This Promise is registered, callback goes to Microtask Queue when resolved
        setTimeout(() => {
            // Simulate 10% failure rate
            if (Math.random() > 0.9) {
                reject("❌ Order rejected: Restaurant is closed");
            } else {
                resolve("Order #" + Math.floor(Math.random() * 10000));
            }
        }, delay);
    });
}

/**
 * Step 2: Prepare Food
 * Restaurant prepares the ordered items
 */
function prepareFood(orderId) {
    return new Promise((resolve, reject) => {
        const delay = getRandomDelay();
        
        setTimeout(() => {
            // Simulate 10% failure rate
            if (Math.random() > 0.9) {
                reject("❌ Preparation failed: Ingredient unavailable");
            } else {
                resolve(`Food prepared for ${orderId}`);
            }
        }, delay);
    });
}

/**
 * Step 3: Pack Order
 * Food is packaged for delivery
 */
function packOrder(orderId) {
    return new Promise((resolve, reject) => {
        const delay = getRandomDelay();
        
        setTimeout(() => {
            // Simulate 10% failure rate
            if (Math.random() > 0.9) {
                reject("❌ Packing failed: No packaging available");
            } else {
                resolve(`${orderId} packaged`);
            }
        }, delay);
    });
}

/**
 * Step 4: Dispatch Order
 * Delivery partner picks up the order
 */
function dispatchOrder(orderId) {
    return new Promise((resolve, reject) => {
        const delay = getRandomDelay();
        
        setTimeout(() => {
            // Simulate 10% failure rate
            if (Math.random() > 0.9) {
                reject("❌ Dispatch failed: No delivery partner available");
            } else {
                resolve(`${orderId} dispatched with partner #${Math.floor(Math.random() * 100)}`);
            }
        }, delay);
    });
}

/**
 * Step 5: Deliver Order
 * Order reaches the customer
 */
function deliverOrder(orderId) {
    return new Promise((resolve, reject) => {
        const delay = getRandomDelay();
        
        setTimeout(() => {
            // Simulate 10% failure rate
            if (Math.random() > 0.9) {
                reject("❌ Delivery failed: Customer unreachable");
            } else {
                resolve(`${orderId} delivered successfully!`);
            }
        }, delay);
    });
}

/**
 * Main Pipeline Runner using async/await
 * 
 * ASYNC/AWAIT FLOW EXPLANATION:
 * 
 * 1. async keyword:
 *    - Makes function return a Promise automatically
 *    - Allows use of await inside
 * 
 * 2. await keyword:
 *    - Pauses function execution until Promise resolves
 *    - Does NOT block the Event Loop (other code can run)
 *    - If Promise rejects, throws an error (caught by try/catch)
 * 
 * 3. Event Loop Control Flow:
 *    - When await is encountered, function is suspended
 *    - Event Loop continues with other tasks
 *    - When Promise resolves, function resumes from await point
 *    - This is why async code doesn't block the main thread
 */
async function runPipeline() {
    console.log("🚀 Start Pipeline");
    console.log("─".repeat(50) + "\n");
    
    const startTime = Date.now();
    let orderId;
    
    try {
        // STEP 1: Take Order
        // Event Loop: Main thread waits here, but doesn't block
        // Other synchronous code would run if present
        console.log("📱 Step 1: Taking order...");
        orderId = await takeOrder();
        console.log(`   ✅ ${orderId} received`);
        console.log(`   ⏱️  ${((Date.now() - startTime) / 1000).toFixed(2)}s elapsed\n`);
        
        // STEP 2: Prepare Food
        // Event Loop: Function suspended here until prepareFood resolves
        console.log("👨‍🍳 Step 2: Preparing food...");
        const prepared = await prepareFood(orderId);
        console.log(`   ✅ ${prepared}`);
        console.log(`   ⏱️  ${((Date.now() - startTime) / 1000).toFixed(2)}s elapsed\n`);
        
        // STEP 3: Pack Order
        // Event Loop: Microtask Queue processes this when Promise resolves
        console.log("📦 Step 3: Packing order...");
        const packed = await packOrder(orderId);
        console.log(`   ✅ ${packed}`);
        console.log(`   ⏱️  ${((Date.now() - startTime) / 1000).toFixed(2)}s elapsed\n`);
        
        // STEP 4: Dispatch Order
        // Event Loop: Function pauses, other events can be processed
        console.log("🏍️  Step 4: Dispatching order...");
        const dispatched = await dispatchOrder(orderId);
        console.log(`   ✅ ${dispatched}`);
        console.log(`   ⏱️  ${((Date.now() - startTime) / 1000).toFixed(2)}s elapsed\n`);
        
        // STEP 5: Deliver Order
        // Event Loop: Final async operation in the chain
        console.log("🏠 Step 5: Delivering order...");
        const delivered = await deliverOrder(orderId);
        console.log(`   ✅ ${delivered}`);
        console.log(`   ⏱️  ${((Date.now() - startTime) / 1000).toFixed(2)}s elapsed\n`);
        
        // Success!
        const totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
        
        console.log("═".repeat(50));
        console.log("✅ DELIVERY COMPLETED!");
        console.log("═".repeat(50));
        console.log(`Order ID: ${orderId}`);
        console.log(`Total Time: ${totalTime}s`);
        console.log(`Status: Successfully Delivered`);
        console.log(`Customer Rating: ⭐⭐⭐⭐⭐`);
        console.log("═".repeat(50));
        
    } catch (error) {
        // Any Promise rejection in the chain triggers this
        // Event Loop: Error is caught and handled synchronously
        const totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
        
        console.log("\n═".repeat(50));
        console.log("🚫 PIPELINE FAILED!");
        console.log("═".repeat(50));
        console.log(`Order ID: ${orderId || "Not assigned"}`);
        console.log(`Error: ${error}`);
        console.log(`Time before failure: ${totalTime}s`);
        console.log(`Status: Cancelled`);
        console.log("═".repeat(50));
        console.log("\n💡 Customer will be notified and refunded");
    }
}

/**
 * DETAILED EVENT LOOP EXPLANATION:
 * 
 * 1. CALL STACK:
 *    - runPipeline() is pushed onto stack
 *    - console.log statements execute immediately
 *    - await suspends function but doesn't block stack
 * 
 * 2. WEB APIs (Browser) / C++ APIs (Node.js):
 *    - setTimeout operations are handled here
 *    - When timer completes, callback moves to Macrotask Queue
 * 
 * 3. MICROTASK QUEUE:
 *    - Promise .then() callbacks wait here
 *    - await internally uses .then()
 *    - All microtasks run before next macrotask
 * 
 * 4. MACROTASK QUEUE:
 *    - setTimeout callbacks wait here
 *    - Processed after all microtasks
 *    - One macrotask per Event Loop cycle
 * 
 * ASYNC/AWAIT VS PROMISES:
 * 
 * With .then():
 * takeOrder()
 *   .then(orderId => prepareFood(orderId))
 *   .then(() => packOrder(orderId))
 *   .catch(error => console.log(error));
 * 
 * With async/await (cleaner):
 * try {
 *   const orderId = await takeOrder();
 *   await prepareFood(orderId);
 *   await packOrder(orderId);
 * } catch (error) {
 *   console.log(error);
 * }
 * 
 * Both do the same thing, but async/await is more readable!
 */

// Start the delivery pipeline
runPipeline();

// This runs immediately (synchronous)
console.log("⏳ Pipeline is running asynchronously...");
console.log("(Main thread is not blocked - other code could run here)\n");

/**
 * KEY TAKEAWAYS:
 * 
 * ✅ async/await makes async code look synchronous
 * ✅ await pauses function execution, NOT the entire program
 * ✅ try/catch works naturally with async/await
 * ✅ Event Loop continues processing other tasks
 * ✅ Microtasks (Promises) run before Macrotasks (setTimeout)
 * ✅ Better error handling than Promise chains
 * ✅ Easier to debug than nested callbacks
 * 
 * BEST PRACTICES:
 * 
 * 1. Always use try/catch with await
 * 2. Don't await unnecessarily (hurts performance)
 * 3. Use Promise.all() for parallel operations
 * 4. Keep async functions focused and small
 * 5. Handle errors at appropriate levels
 * 6. Add logging for debugging async flows
 */
