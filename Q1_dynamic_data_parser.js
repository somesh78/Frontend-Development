"use strict";

// ============================================
// Q1 - Dynamic Data Parser
// ============================================

const apiData = ["25", "true", "false", "NaN", " ", "100px", "3.14", null, undefined];

console.log("=".repeat(60));
console.log("Q1 - DYNAMIC DATA PARSER");
console.log("=".repeat(60));

// Arrays to store valid and invalid numeric data
const validNumbers = [];
const invalidNumbers = [];

console.log("\n--- CONVERSION REPORT ---\n");

// Loop through each value in apiData
for (let i = 0; i < apiData.length; i++) {
    const value = apiData[i];
    
    console.log(`\nProcessing Index ${i}: ${JSON.stringify(value)}`);
    console.log("-".repeat(40));
    
    // Convert to Number
    const asNumber = Number(value);
    console.log(`  As Number:  ${asNumber}`);
    
    // Convert to Boolean
    const asBoolean = Boolean(value);
    console.log(`  As Boolean: ${asBoolean}`);
    
    // Convert to String
    const asString = String(value);
    console.log(`  As String:  "${asString}"`);
    
    // Check if the converted number is valid
    // Valid: not NaN, not from empty/whitespace strings, not from strings with units
    if (!isNaN(asNumber) && value !== " " && value !== "" && 
        typeof value !== 'string' || (typeof value === 'string' && value.trim() !== "" && !value.includes("px"))) {
        
        // Additional check: ensure it's a valid number conversion
        if (!isNaN(asNumber) && asNumber !== null && value !== " " && 
            !(typeof value === 'string' && value.includes("px"))) {
            validNumbers.push({ original: value, number: asNumber });
            console.log(`  ✓ Valid number added`);
        } else {
            invalidNumbers.push({ original: value, reason: "Invalid conversion" });
            console.log(`  ✗ Invalid number - logged separately`);
        }
    } else {
        invalidNumbers.push({ 
            original: value, 
            reason: isNaN(asNumber) ? "Results in NaN" : "Empty/Invalid format" 
        });
        console.log(`  ✗ Invalid number - logged separately`);
    }
}

// Print detailed report
console.log("\n" + "=".repeat(60));
console.log("FINAL REPORT");
console.log("=".repeat(60));

console.log("\n📊 VALID NUMERIC DATA:");
console.log("-".repeat(60));
if (validNumbers.length > 0) {
    for (let i = 0; i < validNumbers.length; i++) {
        console.log(`  ${i + 1}. Original: ${JSON.stringify(validNumbers[i].original)} → Number: ${validNumbers[i].number}`);
    }
} else {
    console.log("  No valid numbers found");
}

console.log("\n❌ INVALID NUMERIC DATA:");
console.log("-".repeat(60));
if (invalidNumbers.length > 0) {
    for (let i = 0; i < invalidNumbers.length; i++) {
        console.log(`  ${i + 1}. Original: ${JSON.stringify(invalidNumbers[i].original)} → Reason: ${invalidNumbers[i].reason}`);
    }
} else {
    console.log("  No invalid numbers found");
}

console.log("\n📈 SUMMARY:");
console.log("-".repeat(60));
console.log(`  Total entries processed: ${apiData.length}`);
console.log(`  Valid numbers: ${validNumbers.length}`);
console.log(`  Invalid numbers: ${invalidNumbers.length}`);
console.log("=".repeat(60));
