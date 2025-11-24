// ============================================
// Q5 - Frontend Rush: Avoiding Callback Hell
// ============================================

"use strict";

console.log("========================================");
console.log("BUILD PIPELINE SIMULATION");
console.log("========================================\n");

/**
 * Individual pipeline stage functions
 */
function design(callback) {
    setTimeout(() => {
        console.log("✓ Step 1: Design completed");
        callback();
    }, 1000);
}

function build(callback) {
    setTimeout(() => {
        console.log("✓ Step 2: Build completed");
        callback();
    }, 1000);
}

function test(callback) {
    setTimeout(() => {
        console.log("✓ Step 3: Testing completed");
        callback();
    }, 1000);
}

function deploy(callback) {
    setTimeout(() => {
        console.log("✓ Step 4: Deployment completed");
        callback();
    }, 1000);
}

function celebrate(callback) {
    setTimeout(() => {
        console.log("✓ Step 5: Celebration! 🎉");
        callback();
    }, 1000);
}

/**
 * VERSION 1: CALLBACK HELL (Nested Callbacks)
 * This is hard to read, maintain, and debug
 */
console.log("--- VERSION 1: CALLBACK HELL ---");
console.log("Starting pipeline with nested callbacks...\n");

design(() => {
    build(() => {
        test(() => {
            deploy(() => {
                celebrate(() => {
                    console.log("\n✅ Pipeline completed using callbacks!");
                    console.log("⚠️  Notice the 'pyramid of doom' structure\n");
                    
                    // Start the Promise-based version after callback version completes
                    startPromiseVersion();
                });
            });
        });
    });
});

/**
 * VERSION 2: PROMISE-BASED (using .then() chaining)
 * Better readability than callbacks
 */
function designPromise() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("✓ Step 1: Design completed");
            resolve();
        }, 1000);
    });
}

function buildPromise() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("✓ Step 2: Build completed");
            resolve();
        }, 1000);
    });
}

function testPromise() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("✓ Step 3: Testing completed");
            resolve();
        }, 1000);
    });
}

function deployPromise() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("✓ Step 4: Deployment completed");
            resolve();
        }, 1000);
    });
}

function celebratePromise() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("✓ Step 5: Celebration! 🎉");
            resolve();
        }, 1000);
    });
}

function startPromiseVersion() {
    console.log("========================================");
    console.log("--- VERSION 2: PROMISE CHAINING ---");
    console.log("Starting pipeline with Promises...\n");
    
    designPromise()
        .then(() => buildPromise())
        .then(() => testPromise())
        .then(() => deployPromise())
        .then(() => celebratePromise())
        .then(() => {
            console.log("\n✅ Pipeline completed using Promises!");
            console.log("✨ Much cleaner than nested callbacks\n");
            
            // Start async/await version
            startAsyncAwaitVersion();
        });
}

/**
 * VERSION 3: ASYNC/AWAIT (Modern approach)
 * Most readable and maintainable
 */
async function runPipelineAsync() {
    console.log("========================================");
    console.log("--- VERSION 3: ASYNC/AWAIT ---");
    console.log("Starting pipeline with async/await...\n");
    
    await designPromise();
    await buildPromise();
    await testPromise();
    await deployPromise();
    await celebratePromise();
    
    console.log("\n✅ Pipeline completed using async/await!");
    console.log("🌟 This is the cleanest and most maintainable version!\n");
    
    console.log("========================================");
    console.log("COMPARISON SUMMARY");
    console.log("========================================");
    console.log(`
WHY ASYNC/AWAIT IS BETTER:

1. READABILITY:
   - Code looks synchronous and sequential
   - No nesting or .then() chains
   - Easy to understand the flow

2. ERROR HANDLING:
   - Can use try/catch blocks (familiar pattern)
   - More intuitive than .catch()

3. DEBUGGING:
   - Stack traces are clearer
   - Easier to set breakpoints
   - Step through code naturally

4. MAINTAINABILITY:
   - Adding/removing steps is simple
   - Code is self-documenting
   - Less prone to errors

5. CONTROL FLOW:
   - Easy to add loops and conditions
   - Can use regular JavaScript constructs
   - Better integration with other code

CALLBACK HELL PROBLEMS:
   ❌ Deep nesting (pyramid of doom)
   ❌ Hard to read and maintain
   ❌ Difficult error handling
   ❌ Hard to debug

PROMISE .THEN() IMPROVEMENTS:
   ✓ Flat structure (no nesting)
   ✓ Better error handling
   ⚠️  Still chains can get long

ASYNC/AWAIT BENEFITS:
   ✅ Looks like synchronous code
   ✅ Easy error handling
   ✅ Best readability
   ✅ Modern standard
    `);
    console.log("========================================");
}

function startAsyncAwaitVersion() {
    setTimeout(() => {
        runPipelineAsync();
    }, 1000);
}

/**
 * Note: The three versions will run sequentially to demonstrate the differences
 */
