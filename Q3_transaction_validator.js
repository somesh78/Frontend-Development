"use strict";

// ============================================
// Q3 - Transaction Validator
// ============================================

const transactions = [
    { id: 1, amount: 2000 },
    { id: 2, amount: -500 },
    { id: 3 },
    null
];

console.log("=".repeat(60));
console.log("Q3 - TRANSACTION VALIDATOR");
console.log("=".repeat(60));

// Arrays to categorize transactions
const validTransactions = [];
const invalidTransactions = [];

// Error counters
let negativeAmountErrors = 0;
let missingPropertyErrors = 0;
let nullEntryErrors = 0;

console.log("\n--- VALIDATING TRANSACTIONS ---\n");

// Process each transaction
for (let i = 0; i < transactions.length; i++) {
    try {
        const transaction = transactions[i];
        
        console.log(`Processing Transaction Index ${i}:`);
        console.log("-".repeat(50));
        
        // Check for null entry
        if (transaction === null || transaction === undefined) {
            nullEntryErrors++;
            throw new Error("NULL_ENTRY: Transaction is null or undefined");
        }
        
        // Check for missing id
        if (!transaction.hasOwnProperty('id') || transaction.id === undefined) {
            missingPropertyErrors++;
            throw new Error("MISSING_ID: Transaction ID is missing");
        }
        
        // Check for missing amount
        if (!transaction.hasOwnProperty('amount') || transaction.amount === undefined) {
            missingPropertyErrors++;
            throw new Error("MISSING_AMOUNT: Transaction amount is missing");
        }
        
        // Check for negative amount
        if (transaction.amount < 0) {
            negativeAmountErrors++;
            throw new Error("NEGATIVE_AMOUNT: Transaction amount cannot be negative");
        }
        
        // If all validations pass
        validTransactions.push(transaction);
        console.log(`✓ Valid Transaction`);
        console.log(`  ID: ${transaction.id}`);
        console.log(`  Amount: ₹${transaction.amount}`);
        console.log("");
        
    } catch (error) {
        // Categorize and log the error
        invalidTransactions.push({
            index: i,
            transaction: transactions[i],
            error: error.message
        });
        
        console.log(`✗ Invalid Transaction`);
        console.log(`  Error: ${error.message}`);
        console.log(`  Data: ${JSON.stringify(transactions[i])}`);
        console.log("");
    }
}

// Print final reports
console.log("=".repeat(60));
console.log("VALIDATION REPORT");
console.log("=".repeat(60));

console.log("\n✅ VALID TRANSACTIONS:");
console.log("-".repeat(60));
if (validTransactions.length > 0) {
    for (let i = 0; i < validTransactions.length; i++) {
        console.log(`  ${i + 1}. ID: ${validTransactions[i].id} | Amount: ₹${validTransactions[i].amount}`);
    }
} else {
    console.log("  No valid transactions found");
}

console.log("\n❌ INVALID TRANSACTIONS:");
console.log("-".repeat(60));
if (invalidTransactions.length > 0) {
    for (let i = 0; i < invalidTransactions.length; i++) {
        console.log(`  ${i + 1}. Index: ${invalidTransactions[i].index}`);
        console.log(`     Error: ${invalidTransactions[i].error}`);
        console.log(`     Data: ${JSON.stringify(invalidTransactions[i].transaction)}`);
    }
} else {
    console.log("  No invalid transactions found");
}

console.log("\n📊 ERROR BREAKDOWN:");
console.log("-".repeat(60));
console.log(`  Negative Amount Errors:   ${negativeAmountErrors}`);
console.log(`  Missing Property Errors:  ${missingPropertyErrors}`);
console.log(`  Null Entry Errors:        ${nullEntryErrors}`);

console.log("\n📈 SUMMARY:");
console.log("-".repeat(60));
console.log(`  Total Transactions:       ${transactions.length}`);
console.log(`  Successful Validations:   ${validTransactions.length}`);
console.log(`  Failed Validations:       ${invalidTransactions.length}`);
console.log(`  Success Rate:             ${((validTransactions.length / transactions.length) * 100).toFixed(1)}%`);
console.log("=".repeat(60));

/*
 * DEBUGGING TIP:
 * Set a breakpoint at line 25 (inside the for loop) to watch:
 * - transaction variable state
 * - validTransactions array growth
 * - invalidTransactions array growth
 * - error counter changes
 */
