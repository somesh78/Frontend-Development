// ============================================
// Q8 - Order Processing Flow: Async Retry Mechanism
// ============================================

"use strict";

console.log("========================================");
console.log("ORDER PROCESSING SYSTEM WITH RETRY");
console.log("========================================\n");

/**
 * Simulates submitting an order to a backend API
 * This function has a 50% failure rate to simulate network issues
 */
function submitOrder() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // 50% chance of success
            if (Math.random() > 0.5) {
                resolve("Order submitted successfully!");
            } else {
                reject("Network error: Could not reach server");
            }
        }, 1000);
    });
}

/**
 * Process order with retry mechanism
 * Attempts up to maxAttempts times before giving up
 */
async function processOrder(maxAttempts = 3) {
    console.log(`🛒 Attempting to process order (Max attempts: ${maxAttempts})\n`);
    
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            console.log(`🔄 Attempt ${attempt}/${maxAttempts}...`);
            
            // Try to submit order
            const result = await submitOrder();
            
            // If successful
            console.log(`✅ Attempt ${attempt}: Success`);
            console.log(`   ${result}`);
            
            console.log("\n========================================");
            console.log("✅ ORDER PROCESSED SUCCESSFULLY");
            console.log("========================================");
            console.log(`Total attempts needed: ${attempt}`);
            console.log("Order ID: ORD-" + Date.now());
            console.log("Status: Confirmed");
            console.log("========================================");
            
            return result; // Exit on success
            
        } catch (error) {
            console.log(`❌ Attempt ${attempt}: Failed`);
            console.log(`   Error: ${error}`);
            
            // If not the last attempt, wait before retrying
            if (attempt < maxAttempts) {
                const waitTime = attempt * 1000; // Exponential backoff
                console.log(`   ⏳ Waiting ${waitTime / 1000}s before retry...\n`);
                await new Promise(resolve => setTimeout(resolve, waitTime));
            } else {
                // Last attempt failed
                console.log("\n========================================");
                console.log("❌ ORDER PROCESSING FAILED");
                console.log("========================================");
                console.log(`All ${maxAttempts} attempts failed`);
                console.log("Please try again later or contact support");
                console.log("========================================");
                
                throw new Error("Order could not be processed after multiple attempts");
            }
        }
    }
}

/**
 * Enhanced version with exponential backoff and detailed logging
 */
async function processOrderEnhanced(maxAttempts = 5) {
    console.log("\n========================================");
    console.log("ENHANCED ORDER PROCESSING");
    console.log("========================================\n");
    console.log("Features:");
    console.log("  ✓ Exponential backoff");
    console.log("  ✓ Detailed logging");
    console.log("  ✓ Progress tracking\n");
    
    const startTime = Date.now();
    let totalWaitTime = 0;
    
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            const attemptStart = Date.now();
            
            console.log(`📦 Attempt ${attempt}/${maxAttempts} [${new Date().toLocaleTimeString()}]`);
            
            const result = await submitOrder();
            
            const attemptTime = ((Date.now() - attemptStart) / 1000).toFixed(2);
            const totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
            
            console.log(`✅ Success on attempt ${attempt}`);
            console.log(`   Attempt time: ${attemptTime}s`);
            console.log(`   Total time: ${totalTime}s`);
            console.log(`   Wait time: ${(totalWaitTime / 1000).toFixed(2)}s`);
            
            console.log("\n========================================");
            console.log("📊 PROCESSING STATISTICS");
            console.log("========================================");
            console.log(`Attempts used: ${attempt}/${maxAttempts}`);
            console.log(`Success rate: ${((1 / attempt) * 100).toFixed(1)}%`);
            console.log(`Total processing time: ${totalTime}s`);
            console.log(`Average attempt time: ${(totalTime / attempt).toFixed(2)}s`);
            console.log("========================================");
            
            return result;
            
        } catch (error) {
            console.log(`❌ Failed: ${error}`);
            
            if (attempt < maxAttempts) {
                // Exponential backoff: 1s, 2s, 4s, 8s...
                const backoffTime = Math.pow(2, attempt - 1) * 1000;
                totalWaitTime += backoffTime;
                
                console.log(`   ⏳ Backing off for ${backoffTime / 1000}s...`);
                console.log(`   📊 Success rate so far: 0/${attempt} (0%)\n`);
                
                await new Promise(resolve => setTimeout(resolve, backoffTime));
            } else {
                const totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
                
                console.log("\n========================================");
                console.log("❌ PROCESSING FAILED - ALL ATTEMPTS EXHAUSTED");
                console.log("========================================");
                console.log(`Total attempts: ${maxAttempts}`);
                console.log(`Total time spent: ${totalTime}s`);
                console.log(`Total wait time: ${(totalWaitTime / 1000).toFixed(2)}s`);
                console.log("\n💡 Suggestions:");
                console.log("   1. Check your internet connection");
                console.log("   2. Try again later");
                console.log("   3. Contact customer support");
                console.log("========================================");
                
                throw new Error("Order could not be processed");
            }
        }
    }
}

/**
 * Main execution
 */
async function main() {
    try {
        // First attempt with standard retry
        await processOrder(3);
        
    } catch (error) {
        console.log("\n⚠️  Standard retry failed, trying enhanced version...\n");
        
        // Wait a bit before enhanced attempt
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        try {
            await processOrderEnhanced(5);
        } catch (error) {
            console.log("\n🚨 CRITICAL: Both retry mechanisms failed");
            console.log("Please contact technical support");
        }
    }
}

// Start the order processing
main();

/**
 * RETRY STRATEGIES EXPLAINED:
 * 
 * 1. SIMPLE RETRY:
 *    - Fixed delay between attempts
 *    - Good for: Simple failures, quick recovery expected
 *    - Example: Wait 1s between each retry
 * 
 * 2. EXPONENTIAL BACKOFF:
 *    - Increasing delay: 1s, 2s, 4s, 8s, 16s...
 *    - Good for: Rate limiting, server overload
 *    - Reduces server pressure
 * 
 * 3. JITTERED BACKOFF:
 *    - Exponential + random component
 *    - Good for: Multiple clients, avoiding thundering herd
 *    - Example: Wait (2^attempt * 1000) + random(0-1000)ms
 * 
 * BEST PRACTICES:
 * ✅ Set maximum retry attempts
 * ✅ Use exponential backoff for external APIs
 * ✅ Log each attempt for debugging
 * ✅ Provide user feedback
 * ✅ Have a fallback plan
 * ✅ Consider circuit breaker pattern for repeated failures
 */
