// ============================================
// Q5: Prototypal Inheritance
// ============================================

"use strict";

console.log("=== PROTOTYPAL INHERITANCE: Person → Student ===\n");

/**
 * Person constructor
 * @param {string} name - Person's name
 */
function Person(name) {
    this.name = name;
}

// Add method to Person prototype
Person.prototype.showName = function() {
    console.log(`Name: ${this.name}`);
};

/**
 * Student constructor (inherits from Person)
 * @param {string} name - Student's name
 * @param {string} branch - Student's branch
 */
function Student(name, branch) {
    // Call Person constructor with Student's context
    Person.call(this, name);
    this.branch = branch;
}

// Set up inheritance: Student inherits from Person
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

// Add Student-specific method
Student.prototype.showBranch = function() {
    console.log(`Branch: ${this.branch}`);
};

// Add method to show both name and branch
Student.prototype.showDetails = function() {
    console.log(`Name: ${this.name}, Branch: ${this.branch}`);
};

// Create student objects
const student1 = new Student("Alice", "Computer Science");
const student2 = new Student("Bob", "Electrical Engineering");

console.log("--- Student 1 ---");
student1.showName();        // Inherited from Person
student1.showBranch();      // Student's own method
student1.showDetails();     // Student's method using both properties

console.log("\n--- Student 2 ---");
student2.showName();
student2.showBranch();
student2.showDetails();

// Demonstrate prototype chain
console.log("\n=== PROTOTYPE CHAIN DEMONSTRATION ===");

console.log("\nChecking prototype chain:");
console.log("student1 instanceof Student:", student1 instanceof Student);
console.log("student1 instanceof Person:", student1 instanceof Person);
console.log("student1 instanceof Object:", student1 instanceof Object);

console.log("\nPrototype chain:");
console.log("student1 → Student.prototype → Person.prototype → Object.prototype → null");

console.log("\nVerifying the chain:");
console.log("student1.__proto__ === Student.prototype:", 
    Object.getPrototypeOf(student1) === Student.prototype);
console.log("Student.prototype.__proto__ === Person.prototype:", 
    Object.getPrototypeOf(Student.prototype) === Person.prototype);

// Show that Student has access to Person's methods
console.log("\n--- Method Resolution ---");
console.log("When student1.showName() is called:");
console.log("1. JS checks student1 object - not found");
console.log("2. JS checks Student.prototype - not found");
console.log("3. JS checks Person.prototype - FOUND!");
console.log("4. Method is executed");

// Test method availability
console.log("\n--- Testing Method Availability ---");
console.log("student1 has showName (from Person):", typeof student1.showName === 'function');
console.log("student1 has showBranch (from Student):", typeof student1.showBranch === 'function');
console.log("student1 has showDetails (from Student):", typeof student1.showDetails === 'function');

// Create a plain Person object for comparison
const person1 = new Person("Charlie");
console.log("\n--- Comparing Person and Student ---");
console.log("Person object:");
person1.showName();
console.log("Person has showBranch?", typeof person1.showBranch === 'function'); // false

console.log("\nStudent object:");
student1.showName();
student1.showBranch();

/*
EXPLANATION OF PROTOTYPAL INHERITANCE:

1. INHERITANCE SETUP:
   Student.prototype = Object.create(Person.prototype);
   - Creates a new object with Person.prototype as its prototype
   - Student now inherits all Person methods

2. CONSTRUCTOR CORRECTION:
   Student.prototype.constructor = Student;
   - Restores the constructor reference
   - Important for instanceof checks

3. CALLING PARENT CONSTRUCTOR:
   Person.call(this, name);
   - Calls Person constructor in Student's context
   - Initializes inherited properties

4. PROTOTYPE CHAIN:
   student1 → Student.prototype → Person.prototype → Object.prototype → null
   - Each object links to its constructor's prototype
   - Forms a chain for method/property lookup

5. METHOD RESOLUTION:
   - When accessing a property/method, JS searches up the chain
   - First match is used
   - This enables inheritance and method sharing
*/
