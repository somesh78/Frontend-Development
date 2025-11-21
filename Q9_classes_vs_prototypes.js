// ============================================
// Q9: ES6 Classes vs Prototype Inheritance
// Person → Student Inheritance Comparison
// ============================================

"use strict";

console.log("=== COMPARING PROTOTYPE vs ES6 CLASS INHERITANCE ===\n");

// ============================================
// PART 1: PROTOTYPE-BASED INHERITANCE
// ============================================

console.log("--- PART 1: PROTOTYPE-BASED INHERITANCE ---\n");

/**
 * Person constructor (Prototype version)
 */
function PersonPrototype(name) {
    this.name = name;
}

PersonPrototype.prototype.showName = function() {
    console.log(`Name: ${this.name}`);
};

PersonPrototype.prototype.greet = function() {
    console.log(`Hello, I am ${this.name}`);
};

/**
 * Student constructor (Prototype version)
 */
function StudentPrototype(name, branch) {
    PersonPrototype.call(this, name);
    this.branch = branch;
}

// Set up inheritance
StudentPrototype.prototype = Object.create(PersonPrototype.prototype);
StudentPrototype.prototype.constructor = StudentPrototype;

StudentPrototype.prototype.showBranch = function() {
    console.log(`Branch: ${this.branch}`);
};

StudentPrototype.prototype.showDetails = function() {
    console.log(`Name: ${this.name}, Branch: ${this.branch}`);
};

// Create prototype-based student
const prototypeStudent = new StudentPrototype("Alice", "Computer Science");
console.log("Prototype Student:");
prototypeStudent.showName();
prototypeStudent.showBranch();
prototypeStudent.greet();
prototypeStudent.showDetails();

// ============================================
// PART 2: ES6 CLASS-BASED INHERITANCE
// ============================================

console.log("\n--- PART 2: ES6 CLASS-BASED INHERITANCE ---\n");

/**
 * Person class (ES6 version)
 */
class Person {
    constructor(name) {
        this.name = name;
    }

    showName() {
        console.log(`Name: ${this.name}`);
    }

    greet() {
        console.log(`Hello, I am ${this.name}`);
    }
}

/**
 * Student class (ES6 version) - extends Person
 */
class Student extends Person {
    constructor(name, branch) {
        super(name); // Call parent constructor
        this.branch = branch;
    }

    showBranch() {
        console.log(`Branch: ${this.branch}`);
    }

    showDetails() {
        console.log(`Name: ${this.name}, Branch: ${this.branch}`);
    }
}

// Create ES6 class-based student
const classStudent = new Student("Bob", "Electrical Engineering");
console.log("ES6 Class Student:");
classStudent.showName();
classStudent.showBranch();
classStudent.greet();
classStudent.showDetails();

// ============================================
// PART 3: PROVING THEY BEHAVE THE SAME
// ============================================

console.log("\n=== PROVING BOTH VERSIONS BEHAVE THE SAME ===\n");

console.log("1. Testing instanceof:");
console.log("prototypeStudent instanceof StudentPrototype:", 
    prototypeStudent instanceof StudentPrototype);
console.log("prototypeStudent instanceof PersonPrototype:", 
    prototypeStudent instanceof PersonPrototype);
console.log("classStudent instanceof Student:", 
    classStudent instanceof Student);
console.log("classStudent instanceof Person:", 
    classStudent instanceof Person);

console.log("\n2. Testing method access:");
console.log("Prototype student has showName?", 
    typeof prototypeStudent.showName === 'function');
console.log("Prototype student has greet?", 
    typeof prototypeStudent.greet === 'function');
console.log("Class student has showName?", 
    typeof classStudent.showName === 'function');
console.log("Class student has greet?", 
    typeof classStudent.greet === 'function');

console.log("\n3. Testing prototype chain:");
console.log("Prototype version:");
console.log("  Student.prototype.__proto__ === Person.prototype:", 
    Object.getPrototypeOf(StudentPrototype.prototype) === PersonPrototype.prototype);
console.log("Class version:");
console.log("  Student.prototype.__proto__ === Person.prototype:", 
    Object.getPrototypeOf(Student.prototype) === Person.prototype);

// ============================================
// PART 4: SIDE-BY-SIDE COMPARISON
// ============================================

console.log("\n=== SIDE-BY-SIDE COMPARISON ===\n");

// Create multiple instances
const protoStudent1 = new StudentPrototype("Charlie", "Mathematics");
const protoStudent2 = new StudentPrototype("Diana", "Physics");
const classStudent1 = new Student("Eve", "Chemistry");
const classStudent2 = new Student("Frank", "Biology");

console.log("Prototype Students:");
protoStudent1.showDetails();
protoStudent2.showDetails();

console.log("\nClass Students:");
classStudent1.showDetails();
classStudent2.showDetails();

// ============================================
// PART 5: ADVANCED FEATURES WITH ES6 CLASSES
// ============================================

console.log("\n=== ADVANCED ES6 CLASS FEATURES ===\n");

class EnhancedStudent extends Student {
    constructor(name, branch, year) {
        super(name, branch);
        this.year = year;
    }

    // Method overriding
    showDetails() {
        console.log(`Name: ${this.name}, Branch: ${this.branch}, Year: ${this.year}`);
    }

    // Static method
    static getSchoolName() {
        return "BridgeLabz University";
    }

    // Getter
    get info() {
        return `${this.name} - ${this.branch}`;
    }

    // Setter
    set info(value) {
        const [name, branch] = value.split(' - ');
        this.name = name;
        this.branch = branch;
    }
}

const enhancedStudent = new EnhancedStudent("Grace", "AI/ML", 2024);
console.log("Enhanced Student:");
enhancedStudent.showDetails();
console.log("Using getter - info:", enhancedStudent.info);
console.log("Static method - School:", EnhancedStudent.getSchoolName());

/*
DETAILED COMPARISON:

┌─────────────────────────┬──────────────────────────┬──────────────────────────┐
│ Feature                 │ Prototype                │ ES6 Class                │
├─────────────────────────┼──────────────────────────┼──────────────────────────┤
│ Syntax                  │ Function-based           │ Class-based              │
│ Inheritance Setup       │ Manual prototype chain   │ extends keyword          │
│ Parent Constructor Call │ Parent.call(this, args)  │ super(args)              │
│ Readability             │ More verbose             │ Cleaner, more intuitive  │
│ Under the hood          │ Direct prototype chain   │ Syntactic sugar          │
│ Static methods          │ Function.method = ...    │ static method() { }      │
│ Getters/Setters         │ Object.defineProperty    │ get/set keywords         │
└─────────────────────────┴──────────────────────────┴──────────────────────────┘

KEY POINTS:

1. ES6 CLASSES ARE SYNTACTIC SUGAR:
   - Classes in JavaScript are still prototype-based under the hood
   - They provide cleaner syntax for the same functionality
   - Both create the same prototype chain

2. ADVANTAGES OF ES6 CLASSES:
   ✓ Cleaner, more readable syntax
   ✓ Less boilerplate code
   ✓ Built-in support for extends and super
   ✓ Easier to understand for developers from other OOP languages
   ✓ Less error-prone

3. WHEN TO USE EACH:
   - Use ES6 classes in modern JavaScript applications
   - Prototype syntax is important to understand for:
     * Legacy code maintenance
     * Understanding how JavaScript inheritance works
     * Deep understanding of the language

4. THEY PRODUCE IDENTICAL RESULTS:
   - Same prototype chain
   - Same memory efficiency
   - Same method resolution
   - Same instanceof behavior

5. BOTH VERSIONS:
   ✓ Create prototype-based inheritance
   ✓ Share methods across instances
   ✓ Support method overriding
   ✓ Maintain the prototype chain
*/

console.log("\n=== CONCLUSION ===");
console.log("✓ Both prototype and class versions create the same inheritance structure");
console.log("✓ ES6 classes are preferred for modern JavaScript");
console.log("✓ Understanding prototypes helps you understand how classes work internally");
console.log("✓ Choose classes for new code, but understand prototypes for the language");
