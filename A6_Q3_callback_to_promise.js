// ============================================
// Q3 - Bug Tracker: Callback to Promise Migration
// ============================================

"use strict";

console.log("========================================");
console.log("BUG TRACKER SYSTEM");
console.log("========================================\n");

/**
 * OLD VERSION: Callback-based approach
 * This is the legacy code that uses callbacks
 */
function fetchBugs(callback) {
    setTimeout(() => {
        callback(["UI glitch", "API timeout", "Login failure"]);
    }, 1000);
}

console.log("--- OLD VERSION (Callback-based) ---");
fetchBugs((bugs) => {
    console.log("Bugs fetched using callbacks:");
    bugs.forEach((bug, index) => {
        console.log(`  ${index + 1}. ${bug}`);
    });
});

/**
 * NEW VERSION: Promise-based approach
 * Modern, cleaner implementation using Promises
 */
function getBugs() {
    return new Promise((resolve, reject) => {
        console.log("\n🔍 Fetching bugs from server...");
        
        setTimeout(() => {
            // Simulate random API failure (30% chance)
            const shouldFail = Math.random() > 0.7;
            
            if (shouldFail) {
                reject("❌ API Error: Unable to fetch bugs from server");
            } else {
                const bugs = [
                    { id: 1, type: "UI glitch", severity: "Medium", status: "Open" },
                    { id: 2, type: "API timeout", severity: "High", status: "In Progress" },
                    { id: 3, type: "Login failure", severity: "Critical", status: "Open" },
                    { id: 4, type: "Memory leak", severity: "High", status: "Open" },
                    { id: 5, type: "Broken link", severity: "Low", status: "Resolved" }
                ];
                resolve(bugs);
            }
        }, 1000);
    });
}

/**
 * Using the Promise-based version with .then() and .catch()
 */
setTimeout(() => {
    console.log("\n========================================");
    console.log("--- NEW VERSION (Promise-based) ---");
    console.log("========================================");
    
    getBugs()
        .then(bugs => {
            console.log("\n✅ Bugs fetched successfully!\n");
            console.log("📊 BUG REPORT:");
            console.table(bugs);
            
            // Additional analysis
            const openBugs = bugs.filter(bug => bug.status === "Open");
            const criticalBugs = bugs.filter(bug => bug.severity === "Critical");
            
            console.log(`\n📈 Summary:`);
            console.log(`   Total Bugs: ${bugs.length}`);
            console.log(`   Open Bugs: ${openBugs.length}`);
            console.log(`   Critical Bugs: ${criticalBugs.length}`);
        })
        .catch(error => {
            console.log("\n" + error);
            console.log("🔄 Please try again later or contact support.");
        })
        .finally(() => {
            console.log("\n========================================");
            console.log("Bug tracker operation completed");
            console.log("========================================");
        });
}, 2000);

/**
 * BENEFITS OF PROMISE-BASED APPROACH:
 * 
 * 1. Better Error Handling: .catch() provides centralized error handling
 * 2. Chaining: Can chain multiple .then() for sequential operations
 * 3. Readability: More linear and easier to understand
 * 4. Composition: Can use Promise.all(), Promise.race(), etc.
 * 5. Async/Await: Can easily convert to async/await syntax
 * 6. No Callback Hell: Avoids deeply nested callback functions
 */
