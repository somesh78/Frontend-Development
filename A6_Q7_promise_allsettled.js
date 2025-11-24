// ============================================
// Q7 - The Lazy Loader: Promise Combinator Practice
// ============================================

"use strict";

console.log("========================================");
console.log("DASHBOARD MODULE LOADER");
console.log("========================================\n");

/**
 * Module loading functions
 */
function loadProfile() {
    return new Promise((resolve, reject) => {
        console.log("📊 Loading Profile...");
        setTimeout(() => {
            // Randomly reject (20% chance)
            if (Math.random() > 0.8) {
                reject("Failed to load Profile");
            } else {
                resolve("Profile Loaded");
            }
        }, 2000);
    });
}

function loadPosts() {
    return new Promise((resolve, reject) => {
        console.log("📝 Loading Posts...");
        setTimeout(() => {
            // Randomly reject (20% chance)
            if (Math.random() > 0.8) {
                reject("Failed to load Posts");
            } else {
                resolve("Posts Loaded");
            }
        }, 1500);
    });
}

function loadMessages() {
    return new Promise((resolve, reject) => {
        console.log("💬 Loading Messages...");
        setTimeout(() => {
            // Randomly reject (20% chance)
            if (Math.random() > 0.8) {
                reject("Failed to load Messages");
            } else {
                resolve("Messages Loaded");
            }
        }, 1000);
    });
}

/**
 * Load all modules using Promise.allSettled()
 * Unlike Promise.all(), this waits for all promises to settle
 * (either resolve or reject) and returns results for all of them
 */
async function loadDashboard() {
    console.log("🚀 Starting dashboard load...\n");
    
    const startTime = Date.now();
    
    try {
        // Promise.allSettled() returns an array of objects with status and value/reason
        const results = await Promise.allSettled([
            loadProfile(),
            loadPosts(),
            loadMessages()
        ]);
        
        const endTime = Date.now();
        const totalTime = ((endTime - startTime) / 1000).toFixed(2);
        
        console.log("\n========================================");
        console.log("LOADING RESULTS");
        console.log("========================================\n");
        
        // Process each result
        results.forEach((result, index) => {
            const modules = ['Profile', 'Posts', 'Messages'];
            const moduleName = modules[index];
            
            if (result.status === 'fulfilled') {
                console.log(`✅ ${moduleName}: ${result.value}`);
            } else {
                console.log(`❌ ${moduleName}: ${result.reason}`);
            }
        });
        
        // Calculate statistics
        const successful = results.filter(r => r.status === 'fulfilled').length;
        const failed = results.filter(r => r.status === 'rejected').length;
        
        console.log("\n========================================");
        console.log("SUMMARY");
        console.log("========================================");
        console.log(`⏱️  Total Time Taken: ${totalTime}s`);
        console.log(`✅ Successful Modules: ${successful}/${results.length}`);
        console.log(`❌ Failed Modules: ${failed}/${results.length}`);
        console.log(`📊 Success Rate: ${((successful / results.length) * 100).toFixed(1)}%`);
        
        // Determine dashboard status
        if (failed === 0) {
            console.log("\n🎉 Dashboard loaded completely!");
        } else if (failed === results.length) {
            console.log("\n🚫 Dashboard failed to load!");
        } else {
            console.log("\n⚠️  Dashboard loaded partially!");
        }
        
        console.log("========================================");
        
    } catch (error) {
        // This shouldn't happen with allSettled, but good to have
        console.error("❌ Unexpected error:", error);
    }
}

/**
 * Comparison with Promise.all()
 */
async function loadDashboardWithAll() {
    console.log("\n========================================");
    console.log("COMPARISON: USING PROMISE.ALL()");
    console.log("========================================\n");
    console.log("⚠️  Note: Promise.all() fails fast if ANY promise rejects\n");
    
    const startTime = Date.now();
    
    try {
        await Promise.all([
            loadProfile(),
            loadPosts(),
            loadMessages()
        ]);
        
        const endTime = Date.now();
        const totalTime = ((endTime - startTime) / 1000).toFixed(2);
        
        console.log("\n✅ All modules loaded successfully!");
        console.log(`⏱️  Total Time: ${totalTime}s`);
        
    } catch (error) {
        const endTime = Date.now();
        const totalTime = ((endTime - startTime) / 1000).toFixed(2);
        
        console.log(`\n❌ Promise.all() rejected: ${error}`);
        console.log(`⏱️  Time before failure: ${totalTime}s`);
        console.log("⚠️  Other modules may have succeeded, but we don't know!");
    }
    
    console.log("\n========================================");
    console.log("KEY DIFFERENCE:");
    console.log("========================================");
    console.log(`
Promise.allSettled():
  ✅ Waits for ALL promises to complete
  ✅ Returns results for ALL promises (success or failure)
  ✅ Never rejects
  ✅ Good for: Loading multiple independent modules
  
Promise.all():
  ⚠️  Rejects immediately if ANY promise rejects
  ⚠️  Loses results of successful promises on rejection
  ⚠️  Can reject
  ✅ Good for: When ALL operations must succeed
    `);
    console.log("========================================");
}

// Start the dashboard loading process
loadDashboard().then(() => {
    // After first attempt, show comparison with Promise.all()
    setTimeout(() => {
        loadDashboardWithAll();
    }, 2000);
});

/**
 * EXPLANATION:
 * 
 * Promise.allSettled() is perfect for scenarios where:
 * 1. You want to run multiple independent async operations
 * 2. You want results from ALL operations (both success and failure)
 * 3. One failure shouldn't stop other operations
 * 4. You need to show partial success to users
 * 
 * Real-world use cases:
 * - Loading dashboard widgets (some may fail, others succeed)
 * - Batch API calls where partial success is acceptable
 * - Loading optional features that can fail gracefully
 * - Health checks for multiple services
 */
