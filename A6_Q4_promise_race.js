// ============================================
// Q4 - DevOps Delay: Async Timeout Race
// ============================================

"use strict";

console.log("========================================");
console.log("DEPLOYMENT SERVER MONITORING");
console.log("========================================\n");

/**
 * Server A - Responds in 2 seconds
 */
function serverA() {
    return new Promise((resolve, reject) => {
        console.log("🔵 Server A: Deployment started...");
        
        setTimeout(() => {
            // Simulate random failure (20% chance)
            if (Math.random() > 0.8) {
                reject("❌ Server A: Deployment failed!");
            } else {
                console.log("✅ Server A: Deployment completed");
                resolve("Server A Response");
            }
        }, 2000);
    });
}

/**
 * Server B - Responds in 3 seconds
 */
function serverB() {
    return new Promise((resolve, reject) => {
        console.log("🟢 Server B: Deployment started...");
        
        setTimeout(() => {
            // Simulate random failure (20% chance)
            if (Math.random() > 0.8) {
                reject("❌ Server B: Deployment failed!");
            } else {
                console.log("✅ Server B: Deployment completed");
                resolve("Server B Response");
            }
        }, 3000);
    });
}

/**
 * Track the fastest responding server using Promise.race()
 */
console.log("--- USING PROMISE.RACE() ---");
console.log("Waiting for the fastest server...\n");

const startRace = Date.now();

Promise.race([serverA(), serverB()])
    .then(result => {
        const timeRace = ((Date.now() - startRace) / 1000).toFixed(2);
        console.log(`\n⚡ Fastest response: ${result}`);
        console.log(`⏱️  Time taken: ${timeRace}s`);
    })
    .catch(error => {
        console.log(`\n${error}`);
        console.log("⚠️  The faster server encountered an error");
    });

/**
 * Wait for all servers to complete using Promise.all()
 */
setTimeout(() => {
    console.log("\n========================================");
    console.log("--- USING PROMISE.ALL() ---");
    console.log("Waiting for all servers to complete...\n");
    
    const startAll = Date.now();
    
    Promise.all([serverA(), serverB()])
        .then(results => {
            const timeAll = ((Date.now() - startAll) / 1000).toFixed(2);
            console.log("\n🎉 Deployment completed for all servers!");
            console.log("📊 Results:", results);
            console.log(`⏱️  Total time taken: ${timeAll}s`);
        })
        .catch(error => {
            const timeAll = ((Date.now() - startAll) / 1000).toFixed(2);
            console.log(`\n${error}`);
            console.log("⚠️  Deployment failed! At least one server encountered an error");
            console.log(`⏱️  Time before failure: ${timeAll}s`);
        })
        .finally(() => {
            console.log("\n========================================");
            console.log("Monitoring completed");
            console.log("========================================");
        });
}, 4000);

/**
 * EXPLANATION:
 * 
 * Promise.race():
 * - Returns the result of the FIRST promise that settles (resolves or rejects)
 * - Useful for timeout mechanisms or when you only need the fastest response
 * - If the first promise rejects, the race rejects immediately
 * 
 * Promise.all():
 * - Waits for ALL promises to resolve
 * - Returns an array of all results in the same order
 * - If ANY promise rejects, Promise.all() rejects immediately
 * - Useful when you need results from all async operations
 * 
 * Use Cases:
 * - Promise.race(): Health checks, timeout handling, fastest mirror selection
 * - Promise.all(): Batch processing, loading multiple resources, parallel API calls
 */
