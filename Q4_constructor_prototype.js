// ============================================
// Q4: Constructor Function and Prototype
// ============================================

"use strict";

/**
 * Constructor function for Car
 * @param {string} brand - Car brand
 * @param {string} model - Car model
 */
function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}

// Add prototype method - shared across all instances
Car.prototype.getDetails = function() {
    console.log(`Brand: ${this.brand}, Model: ${this.model}`);
};

// Create two car objects
console.log("=== CONSTRUCTOR FUNCTION & PROTOTYPE ===\n");

const car1 = new Car("Toyota", "Camry");
const car2 = new Car("Honda", "Civic");

console.log("--- Car 1 Details ---");
car1.getDetails();

console.log("\n--- Car 2 Details ---");
car2.getDetails();

// Demonstrate prototype sharing
console.log("\n=== PROTOTYPE METHOD SHARING ===");

console.log("\nChecking if both cars share the same prototype method:");
console.log("car1.getDetails === car2.getDetails:", car1.getDetails === car2.getDetails);
// Output: true - they share the same method from prototype

console.log("\nPrototype of car1:", Object.getPrototypeOf(car1));
console.log("Prototype of car2:", Object.getPrototypeOf(car2));

// Add another method to prototype
Car.prototype.startEngine = function() {
    console.log(`${this.brand} ${this.model} engine started!`);
};

console.log("\n--- Testing New Prototype Method ---");
car1.startEngine();
car2.startEngine();

// Create a third car - it also gets all prototype methods
const car3 = new Car("Tesla", "Model 3");
console.log("\n--- Car 3 (created after adding methods) ---");
car3.getDetails();
car3.startEngine();

/*
EXPLANATION OF PROTOTYPE:

1. CONSTRUCTOR FUNCTION:
   - Creates objects with specific properties
   - Uses 'new' keyword to create instances
   - 'this' refers to the new object being created

2. PROTOTYPE:
   - Methods added to prototype are SHARED across all instances
   - More memory efficient than adding methods in constructor
   - All instances can access prototype methods

3. MEMORY EFFICIENCY:
   - If we added methods inside constructor, each object would have its own copy
   - With prototype, only one copy exists in memory, shared by all instances

4. PROTOTYPE CHAIN:
   - Each object has an internal link to its prototype
   - When accessing a method, JS first checks the object, then its prototype
*/

console.log("\n=== COMPARISON: Method in Constructor vs Prototype ===");

function CarWithMethodInside(brand, model) {
    this.brand = brand;
    this.model = model;
    // Method inside constructor - each instance gets a copy
    this.getDetails = function() {
        console.log(`${this.brand} ${this.model}`);
    };
}

const carA = new CarWithMethodInside("Ford", "Mustang");
const carB = new CarWithMethodInside("Chevy", "Corvette");

console.log("\nMethod defined in constructor:");
console.log("carA.getDetails === carB.getDetails:", carA.getDetails === carB.getDetails);
// Output: false - each has its own copy (memory inefficient)
