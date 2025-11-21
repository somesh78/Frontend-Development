// ============================================
// Q2: Apply Operation with Callback
// ============================================

"use strict";

/**
 * Function that applies an operation (callback) to each element in array
 * @param {Array} numbers - Array of numbers
 * @param {Function} operation - Callback function to apply to each number
 * @returns {Array} - New array with operation applied
 */
function applyOperation(numbers, operation) {
    const result = [];
    
    for (let i = 0; i < numbers.length; i++) {
        // Apply the operation callback to each number
        result.push(operation(numbers[i]));
    }
    
    return result;
}

// Test array
const numbers = [1, 2, 3, 4];

console.log("=== APPLY OPERATION DEMONSTRATION ===\n");
console.log("Original array:", numbers);

// Operation 1: Double each number
console.log("\n--- Doubling Each Number ---");
const doubled = applyOperation(numbers, function(num) {
    return num * 2;
});
console.log("Result:", doubled); // [2, 4, 6, 8]

// Operation 2: Square each number
console.log("\n--- Squaring Each Number ---");
const squared = applyOperation(numbers, function(num) {
    return num * num;
});
console.log("Result:", squared); // [1, 4, 9, 16]

// Additional examples
console.log("\n--- Additional Examples ---");

// Triple each number
const tripled = applyOperation(numbers, (num) => num * 3);
console.log("Tripled:", tripled); // [3, 6, 9, 12]

// Add 10 to each number
const addTen = applyOperation(numbers, (num) => num + 10);
console.log("Add 10:", addTen); // [11, 12, 13, 14]

// Convert to negative
const negative = applyOperation(numbers, (num) => -num);
console.log("Negative:", negative); // [-1, -2, -3, -4]

/*
EXPLANATION:
- applyOperation() is a higher-order function that accepts another function as parameter
- The callback 'operation' is executed on each element of the array
- This pattern allows flexible operations without modifying the main function
- Similar to how Array.map() works in JavaScript
*/
