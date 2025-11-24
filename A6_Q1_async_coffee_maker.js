// ============================================
// Q1 - The Startup Morning: Async Coffee Maker
// ============================================

"use strict";

/**
 * Step 1: Boil Water
 * Returns a Promise that resolves after 1-2 seconds
 */
function boilWater() {
    return new Promise((resolve, reject) => {
        const time = Math.random() * 1000 + 1000; // 1-2 seconds
        
        console.log("🔥 Boiling water...");
        
        setTimeout(() => {
            // Simulate random failure (10% chance)
            if (Math.random() > 0.9) {
                reject("❌ Error: Water boiler malfunctioned!");
            } else {
                console.log("✓ Water boiled successfully");
                resolve("Hot water ready");
            }
        }, time);
    });
}

/**
 * Step 2: Brew Coffee
 * Returns a Promise that resolves after 1-2 seconds
 */
function brewCoffee() {
    return new Promise((resolve, reject) => {
        const time = Math.random() * 1000 + 1000; // 1-2 seconds
        
        console.log("☕ Brewing coffee...");
        
        setTimeout(() => {
            // Simulate random failure (10% chance)
            if (Math.random() > 0.9) {
                reject("❌ Error: Coffee machine jammed!");
            } else {
                console.log("✓ Coffee brewed successfully");
                resolve("Fresh coffee ready");
            }
        }, time);
    });
}

/**
 * Step 3: Pour Coffee
 * Returns a Promise that resolves after 1-2 seconds
 */
function pourCoffee() {
    return new Promise((resolve, reject) => {
        const time = Math.random() * 1000 + 1000; // 1-2 seconds
        
        console.log("🥤 Pouring coffee into cup...");
        
        setTimeout(() => {
            // Simulate random failure (10% chance)
            if (Math.random() > 0.9) {
                reject("❌ Error: Cup fell and broke!");
            } else {
                console.log("✓ Coffee poured successfully");
                resolve("Coffee in cup");
            }
        }, time);
    });
}

/**
 * Main Coffee Preparation Process using Promise Chaining
 */
console.log("========================================");
console.log("🌅 COFFEE PREPARATION STARTED");
console.log("========================================\n");

boilWater()
    .then(result => {
        console.log(`→ ${result}\n`);
        return brewCoffee();
    })
    .then(result => {
        console.log(`→ ${result}\n`);
        return pourCoffee();
    })
    .then(result => {
        console.log(`→ ${result}\n`);
        console.log("========================================");
        console.log("✅ Coffee ready for the team!");
        console.log("========================================");
    })
    .catch(error => {
        console.log("\n========================================");
        console.log(error);
        console.log("🚫 Coffee preparation failed!");
        console.log("========================================");
    });

console.log("⏳ Please wait while coffee is being prepared...\n");
