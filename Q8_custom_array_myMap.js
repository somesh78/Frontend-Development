// ============================================
// Q8: Custom Array Prototype Method - myMap()
// ============================================

"use strict";

console.log("=== CUSTOM ARRAY PROTOTYPE METHOD: myMap() ===\n");

/**
 * Add a custom myMap() method to Array.prototype
 * This method behaves like the built-in map() function
 */
Array.prototype.myMap = function(callback) {
    // 'this' refers to the array on which myMap is called
    const result = [];
    
    // Iterate through each element
    for (let i = 0; i < this.length; i++) {
        // Call the callback with: element, index, array
        const mappedValue = callback(this[i], i, this);
        result.push(mappedValue);
    }
    
    return result;
};

// Test the custom myMap method
console.log("--- Testing myMap() ---\n");

const numbers = [1, 2, 3, 4, 5];

console.log("Original array:", numbers);

// Test 1: Double each number
console.log("\n1. Double each number:");
const doubled = numbers.myMap(num => num * 2);
console.log("Result:", doubled); // [2, 4, 6, 8, 10]

// Test 2: Square each number
console.log("\n2. Square each number:");
const squared = numbers.myMap(num => num * num);
console.log("Result:", squared); // [1, 4, 9, 16, 25]

// Test 3: Using index parameter
console.log("\n3. Add index to each number:");
const withIndex = numbers.myMap((num, index) => num + index);
console.log("Result:", withIndex); // [1, 3, 5, 7, 9]

// Test 4: String transformation
const fruits = ["apple", "banana", "cherry"];
console.log("\n4. Convert to uppercase:");
console.log("Original:", fruits);
const upperFruits = fruits.myMap(fruit => fruit.toUpperCase());
console.log("Result:", upperFruits); // ['APPLE', 'BANANA', 'CHERRY']

// Test 5: Complex objects
const users = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 }
];

console.log("\n5. Extract names from objects:");
const names = users.myMap(user => user.name);
console.log("Result:", names); // ['Alice', 'Bob', 'Charlie']

console.log("\n6. Create greeting messages:");
const greetings = users.myMap(user => `Hello, ${user.name}! You are ${user.age} years old.`);
greetings.forEach(greeting => console.log(greeting));

// Compare with built-in map()
console.log("\n=== COMPARING myMap() vs BUILT-IN map() ===\n");

const testArray = [1, 2, 3, 4];

console.log("Using myMap():");
const result1 = testArray.myMap(x => x * 3);
console.log(result1); // [3, 6, 9, 12]

console.log("\nUsing built-in map():");
const result2 = testArray.map(x => x * 3);
console.log(result2); // [3, 6, 9, 12]

console.log("\nBoth produce the same result!");

// Test edge cases
console.log("\n=== TESTING EDGE CASES ===\n");

console.log("1. Empty array:");
const empty = [];
console.log("Result:", empty.myMap(x => x * 2)); // []

console.log("\n2. Array with different types:");
const mixed = [1, "hello", true, null];
const mixedResult = mixed.myMap(item => typeof item);
console.log("Original:", mixed);
console.log("Types:", mixedResult); // ['number', 'string', 'boolean', 'object']

console.log("\n3. Nested arrays:");
const nested = [[1, 2], [3, 4], [5, 6]];
const flattened = nested.myMap(arr => arr[0] + arr[1]);
console.log("Original:", nested);
console.log("Sum of pairs:", flattened); // [3, 7, 11]

/*
EXPLANATION OF THE IMPLEMENTATION:

1. ADDING TO PROTOTYPE:
   Array.prototype.myMap = function(callback) { ... }
   - Adds the method to ALL arrays in JavaScript
   - Every array instance can now use .myMap()

2. THE 'this' KEYWORD:
   - Inside the method, 'this' refers to the array being operated on
   - Example: [1,2,3].myMap() → 'this' is [1,2,3]

3. PARAMETERS:
   - callback(element, index, array)
   - element: current item being processed
   - index: current index
   - array: the original array

4. RETURN VALUE:
   - Returns a new array
   - Original array is NOT modified
   - Same behavior as built-in map()

5. HOW IT WORKS:
   Step 1: Create empty result array
   Step 2: Loop through each element
   Step 3: Call callback with element, index, array
   Step 4: Push returned value to result array
   Step 5: Return the result array

6. IMPORTANT NOTES:
   - This modifies the global Array.prototype
   - In production code, be careful about prototype pollution
   - Better to use built-in map() in real applications
   - This is for learning purposes to understand prototypes

7. DIFFERENCES FROM BUILT-IN map():
   - Built-in map() has optimizations and handles edge cases better
   - Built-in map() handles sparse arrays differently
   - Built-in map() has better performance
   - Our version is educational and demonstrates the concept
*/

console.log("\n=== WHY PROTOTYPE METHODS ARE POWERFUL ===");
console.log("✓ All arrays automatically get the method");
console.log("✓ Method is shared across all instances (memory efficient)");
console.log("✓ Extends functionality of built-in types");
console.log("✓ Demonstrates JavaScript's prototype-based inheritance");
