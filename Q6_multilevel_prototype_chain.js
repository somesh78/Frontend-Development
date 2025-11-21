// ============================================
// Q6: Multi-Level Prototype Chain
// Person → Faculty → Professor
// ============================================

"use strict";

console.log("=== MULTI-LEVEL PROTOTYPE CHAIN ===\n");
console.log("Person → Faculty → Professor\n");

/**
 * Person constructor (Base level)
 * @param {string} name - Person's name
 */
function Person(name) {
    this.name = name;
}

// Person prototype method
Person.prototype.introduce = function() {
    console.log(`Hello, I am ${this.name}`);
};

/**
 * Faculty constructor (Inherits from Person)
 * @param {string} name - Faculty name
 * @param {string} department - Faculty department
 */
function Faculty(name, department) {
    Person.call(this, name);
    this.department = department;
}

// Set up inheritance: Faculty → Person
Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;

// Faculty prototype method
Faculty.prototype.showDepartment = function() {
    console.log(`Department: ${this.department}`);
};

/**
 * Professor constructor (Inherits from Faculty)
 * @param {string} name - Professor name
 * @param {string} department - Professor department
 * @param {string} subject - Professor's subject specialty
 */
function Professor(name, department, subject) {
    Faculty.call(this, name, department);
    this.subject = subject;
}

// Set up inheritance: Professor → Faculty
Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;

// Professor prototype method
Professor.prototype.teach = function() {
    console.log(`${this.name} is teaching ${this.subject}`);
};

// Professor method showing full details
Professor.prototype.showFullDetails = function() {
    console.log(`Professor: ${this.name}`);
    console.log(`Department: ${this.department}`);
    console.log(`Subject: ${this.subject}`);
};

// Create Professor objects
console.log("=== CREATING PROFESSOR OBJECTS ===\n");

const prof1 = new Professor("Dr. Smith", "Computer Science", "Data Structures");
const prof2 = new Professor("Dr. Johnson", "Mathematics", "Calculus");

console.log("--- Professor 1 ---");
prof1.introduce();           // From Person (grandparent)
prof1.showDepartment();      // From Faculty (parent)
prof1.teach();               // From Professor (own)
prof1.showFullDetails();     // From Professor (own)

console.log("\n--- Professor 2 ---");
prof2.introduce();
prof2.showDepartment();
prof2.teach();
prof2.showFullDetails();

// Demonstrate accessing all methods up the chain
console.log("\n=== DEMONSTRATING PROTOTYPE CHAIN ACCESS ===");

console.log("\nProfessor can access:");
console.log("✓ introduce() from Person (Level 3 up)");
console.log("✓ showDepartment() from Faculty (Level 2 up)");
console.log("✓ teach() from Professor (own level)");
console.log("✓ showFullDetails() from Professor (own level)");

// Verify prototype chain
console.log("\n=== PROTOTYPE CHAIN VERIFICATION ===");

console.log("\nInstanceof checks:");
console.log("prof1 instanceof Professor:", prof1 instanceof Professor);
console.log("prof1 instanceof Faculty:", prof1 instanceof Faculty);
console.log("prof1 instanceof Person:", prof1 instanceof Person);
console.log("prof1 instanceof Object:", prof1 instanceof Object);

console.log("\nPrototype chain structure:");
console.log("prof1 → Professor.prototype → Faculty.prototype → Person.prototype → Object.prototype → null");

console.log("\nVerifying chain links:");
console.log("prof1.__proto__ === Professor.prototype:", 
    Object.getPrototypeOf(prof1) === Professor.prototype);
console.log("Professor.prototype.__proto__ === Faculty.prototype:", 
    Object.getPrototypeOf(Professor.prototype) === Faculty.prototype);
console.log("Faculty.prototype.__proto__ === Person.prototype:", 
    Object.getPrototypeOf(Faculty.prototype) === Person.prototype);

// Create objects at each level for comparison
console.log("\n=== COMPARING OBJECTS AT EACH LEVEL ===");

const person = new Person("Alice");
const faculty = new Faculty("Bob", "Physics");
const professor = new Professor("Charlie", "Chemistry", "Organic Chemistry");

console.log("\n--- Person (Base Level) ---");
person.introduce();
console.log("Has showDepartment?", typeof person.showDepartment === 'function');
console.log("Has teach?", typeof person.teach === 'function');

console.log("\n--- Faculty (Middle Level) ---");
faculty.introduce();        // Inherited from Person
faculty.showDepartment();   // Own method
console.log("Has teach?", typeof faculty.teach === 'function'); // false

console.log("\n--- Professor (Top Level) ---");
professor.introduce();        // Inherited from Person (2 levels up)
professor.showDepartment();   // Inherited from Faculty (1 level up)
professor.teach();            // Own method

/*
EXPLANATION OF MULTI-LEVEL INHERITANCE:

1. INHERITANCE HIERARCHY:
   Person (Base)
      ↓
   Faculty (inherits Person)
      ↓
   Professor (inherits Faculty, which inherits Person)

2. METHOD RESOLUTION:
   When prof1.introduce() is called:
   1. Check prof1 object - not found
   2. Check Professor.prototype - not found
   3. Check Faculty.prototype - not found
   4. Check Person.prototype - FOUND!
   5. Execute method

3. PROTOTYPE CHAIN:
   - Each level adds its own properties and methods
   - Lower levels can access all methods from upper levels
   - Upper levels cannot access methods from lower levels

4. MEMORY EFFICIENCY:
   - Methods are defined once on prototypes
   - All instances share the same methods
   - Only properties are duplicated per instance

5. REAL-WORLD ANALOGY:
   - Like a family tree or organizational hierarchy
   - Child inherits traits from parent, grandparent, etc.
   - More specific classes extend more general ones
*/

console.log("\n=== VISUAL REPRESENTATION ===");
console.log(`
                 Person
                   |
              [introduce()]
                   |
                 Faculty
                   |
           [showDepartment()]
                   |
               Professor
                   |
      [teach(), showFullDetails()]
`);
