"use strict";

// ============================================
// Q9 - JSON Audit
// ============================================

const rawData = [
    '{"user":"Alex","age":25}',
    '{"id":2}',
    '{invalid}',
    '{"user":"Mina","age":"22"}'
];

console.log("=".repeat(60));
console.log("Q9 - JSON AUDIT");
console.log("=".repeat(60));

// Arrays to store results
const validEntries = [];
const errors = [];

console.log("\n--- PARSING JSON DATA ---\n");

// Parse each entry with error handling
for (let i = 0; i < rawData.length; i++) {
    try {
        const lineNumber = i + 1;
        const jsonString = rawData[i];
        
        console.log(`Line ${lineNumber}: ${jsonString}`);
        console.log("-".repeat(50));
        
        // Try to parse JSON
        const parsed = JSON.parse(jsonString);
        console.log("  ✓ Valid JSON");
        
        // Check for required keys
        const hasUser = parsed.hasOwnProperty('user');
        const hasAge = parsed.hasOwnProperty('age');
        
        if (!hasUser || !hasAge) {
            const missingKeys = [];
            if (!hasUser) missingKeys.push('user');
            if (!hasAge) missingKeys.push('age');
            
            throw new Error(`Missing required keys: ${missingKeys.join(', ')}`);
        }
        
        console.log("  ✓ All required keys present");
        
        // Convert age to Number if it's a string
        if (typeof parsed.age === 'string') {
            parsed.age = Number(parsed.age);
            console.log("  ℹ Age converted from string to number");
        }
        
        // Validate age is a valid number
        if (isNaN(parsed.age)) {
            throw new Error("Age is not a valid number");
        }
        
        console.log(`  User: ${parsed.user}, Age: ${parsed.age}`);
        
        // Filter under-18 users
        if (parsed.age < 18) {
            console.log("  ⚠ User is under 18 - filtered out");
            errors.push({
                line: lineNumber,
                data: jsonString,
                error: "User is under 18 (filtered)"
            });
        } else {
            console.log("  ✓ Valid entry added");
            validEntries.push(parsed);
        }
        
        console.log("");
        
    } catch (error) {
        console.log(`  ✗ Error: ${error.message}`);
        console.log("");
        
        errors.push({
            line: i + 1,
            data: rawData[i],
            error: error.message
        });
    }
}

// Print final report
console.log("=".repeat(60));
console.log("AUDIT REPORT");
console.log("=".repeat(60));

console.log("\n✅ VALID ENTRIES (Age >= 18):");
console.log("-".repeat(60));
if (validEntries.length > 0) {
    for (let i = 0; i < validEntries.length; i++) {
        console.log(`  ${i + 1}. User: ${validEntries[i].user} | Age: ${validEntries[i].age}`);
    }
} else {
    console.log("  No valid entries found");
}

console.log("\n❌ ERRORS AND FILTERED ENTRIES:");
console.log("-".repeat(60));
if (errors.length > 0) {
    for (let i = 0; i < errors.length; i++) {
        console.log(`  ${i + 1}. Line ${errors[i].line}:`);
        console.log(`     Data: ${errors[i].data}`);
        console.log(`     Error: ${errors[i].error}`);
    }
} else {
    console.log("  No errors found");
}

console.log("\n📊 SUMMARY:");
console.log("-".repeat(60));
console.log(`  Total Entries: ${rawData.length}`);
console.log(`  Valid Entries: ${validEntries.length}`);
console.log(`  Errors/Filtered: ${errors.length}`);
console.log(`  Success Rate: ${((validEntries.length / rawData.length) * 100).toFixed(1)}%`);

console.log("\n" + "=".repeat(60));
console.log("CONTROL FLOW ON ERROR");console.log("=".repeat(60));

console.log(`
HOW TRY...CATCH CONTROLS FLOW:
-------------------------------

1. Code enters try block
2. If error occurs:
   - Immediately jumps to catch block
   - Skips remaining try block code
   - Executes error handling in catch
   - Continues after catch block
3. If no error:
   - Executes all try block code
   - Skips catch block
   - Continues after try...catch

DEBUGGING FLOW:
---------------
Set breakpoints at:
- Line 24 (start of loop)
- Line 29 (JSON.parse)
- Line 36 (key validation)
- Line 49 (age conversion)
- Line 59 (catch block)

Watch variables:
- parsed: see the parsed JSON object
- validEntries: array growth
- errors: error accumulation
- hasUser, hasAge: validation flags

Step through to see:
- How control jumps to catch on error
- How loop continues after error
- How arrays accumulate data
`);

console.log("=".repeat(60));

// BONUS: Demonstrate with additional test data
console.log("\n--- BONUS: ADDITIONAL TEST DATA ---\n");

const bonusData = [
    '{"user":"John","age":30}',
    '{"user":"Sarah","age":17}',    // Under 18
    '{"user":"Mike","age":"invalid"}' // Invalid age
];

console.log("Testing with bonus data:\n");

const bonusValid = [];

for (let i = 0; i < bonusData.length; i++) {
    try {
        const parsed = JSON.parse(bonusData[i]);
        
        if (!parsed.user || !parsed.age) {
            throw new Error("Missing keys");
        }
        
        parsed.age = Number(parsed.age);
        
        if (isNaN(parsed.age)) {
            throw new Error("Invalid age");
        }
        
        if (parsed.age >= 18) {
            bonusValid.push(parsed);
            console.log(`✓ ${parsed.user} (${parsed.age}) - Valid`);
        } else {
            console.log(`⚠ ${parsed.user} (${parsed.age}) - Under 18, filtered`);
        }
        
    } catch (error) {
        console.log(`✗ Line ${i + 1} - ${error.message}`);
    }
}

console.log(`\nBonus Valid Entries: ${bonusValid.length}`);
console.log("=".repeat(60));
