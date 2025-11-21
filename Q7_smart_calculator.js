"use strict";

// ============================================
// Q7 - Smart Calculator
// ============================================

const operations = ["add", "divide", "power", "root", "subtract"];
const num1 = 25;
const num2 = 0;

console.log("=".repeat(60));
console.log("Q7 - SMART CALCULATOR");
console.log("=".repeat(60));

// Custom Error Class
class InvalidOperationError extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidOperationError";
    }
}

// Calculator function
function calculate(operation, a, b) {
    let result;
    
    switch (operation.toLowerCase()) {
        case "add":
            result = a + b;
            break;
            
        case "subtract":
            result = a - b;
            break;
            
        case "multiply":
            result = a * b;
            break;
            
        case "divide":
            if (b === 0) {
                throw new Error("DIVISION_ERROR: Cannot divide by zero");
            }
            result = a / b;
            break;
            
        case "power":
            result = Math.pow(a, b);
            break;
            
        case "root":
            if (a < 0) {
                throw new Error("ROOT_ERROR: Cannot calculate root of negative number");
            }
            // If b is provided, calculate b-th root, otherwise square root
            result = b ? Math.pow(a, 1/b) : Math.sqrt(a);
            break;
            
        default:
            throw new InvalidOperationError(
                `Operation '${operation}' is not recognized. Valid operations: add, subtract, multiply, divide, power, root`
            );
    }
    
    return result;
}

console.log("\n--- CALCULATION RESULTS ---\n");
console.log(`Number 1: ${num1}`);
console.log(`Number 2: ${num2}`);
console.log("");

// Store results for summary
const results = [];

// Test all operations
const testOperations = [...operations, "multiply", "modulus"]; // Added extra operations to test

for (let i = 0; i < testOperations.length; i++) {
    const operation = testOperations[i];
    
    try {
        console.log(`Operation: ${operation.toUpperCase()}`);
        console.log("-".repeat(50));
        
        const result = calculate(operation, num1, num2);
        
        console.log(`✓ Result: ${result}`);
        console.log("");
        
        results.push({
            operation: operation,
            status: "success",
            result: result,
            error: null
        });
        
    } catch (error) {
        console.log(`✗ Error: ${error.message}`);
        console.log(`  Type: ${error.name}`);
        console.log("");
        
        results.push({
            operation: operation,
            status: "failed",
            result: null,
            error: error.message
        });
    }
}

// Print formatted summary
console.log("=".repeat(60));
console.log("CALCULATION SUMMARY");
console.log("=".repeat(60));

console.log("\n✅ SUCCESSFUL OPERATIONS:");
console.log("-".repeat(60));
const successful = results.filter(r => r.status === "success");
if (successful.length > 0) {
    for (let i = 0; i < successful.length; i++) {
        console.log(`  ${i + 1}. ${successful[i].operation.toUpperCase()}: ${num1} → ${successful[i].result}`);
    }
} else {
    console.log("  No successful operations");
}

console.log("\n❌ FAILED OPERATIONS:");
console.log("-".repeat(60));
const failed = results.filter(r => r.status === "failed");
if (failed.length > 0) {
    for (let i = 0; i < failed.length; i++) {
        console.log(`  ${i + 1}. ${failed[i].operation.toUpperCase()}: ${failed[i].error}`);
    }
} else {
    console.log("  No failed operations");
}

console.log("\n📊 STATISTICS:");
console.log("-".repeat(60));
console.log(`  Total Operations: ${results.length}`);
console.log(`  Successful: ${successful.length}`);
console.log(`  Failed: ${failed.length}`);
console.log(`  Success Rate: ${((successful.length / results.length) * 100).toFixed(1)}%`);

console.log("\n" + "=".repeat(60));
console.log("ERROR HANDLING DEMONSTRATION");
console.log("=".repeat(60));

console.log("\nTesting specific error cases:\n");

// Test divide by zero
console.log("1. Divide by Zero:");
console.log("-".repeat(50));
try {
    const result = calculate("divide", 10, 0);
    console.log(`Result: ${result}`);
} catch (error) {
    console.log(`✗ Caught: ${error.message}`);
}

// Test root of negative
console.log("\n2. Root of Negative Number:");
console.log("-".repeat(50));
try {
    const result = calculate("root", -25, 2);
    console.log(`Result: ${result}`);
} catch (error) {
    console.log(`✗ Caught: ${error.message}`);
}

// Test invalid operation
console.log("\n3. Invalid Operation:");
console.log("-".repeat(50));
try {
    const result = calculate("factorial", 5, 0);
    console.log(`Result: ${result}`);
} catch (error) {
    console.log(`✗ Caught: ${error.name} - ${error.message}`);
}

console.log("\n" + "=".repeat(60));
