"use strict";

/**
 * Q4. Employee Inheritance
 * - Base Employee class
 * - Manager inherits and overrides work() method
 * - Runtime polymorphism demonstration
 */

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(`${this.name} is working in ${this.department} department`);
    }

    displayInfo() {
        console.log(`\nEmployee: ${this.name}`);
        console.log(`Department: ${this.department}`);
    }
}

class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department); // Call parent constructor
        this.teamSize = teamSize;
    }

    // Override work() method
    work() {
        console.log(`${this.name} is managing the ${this.department} team with ${this.teamSize} members`);
    }

    // Additional method specific to Manager
    conductMeeting() {
        console.log(`${this.name} is conducting a team meeting`);
    }

    displayInfo() {
        super.displayInfo(); // Call parent method
        console.log(`Team Size: ${this.teamSize}`);
        console.log(`Role: Manager`);
    }
}

console.log('=== Employee Inheritance System ===\n');

// Create Employee objects
const emp1 = new Employee('Rahul Sharma', 'Development');
const emp2 = new Employee('Priya Singh', 'Testing');
const emp3 = new Employee('Amit Kumar', 'Design');

// Create Manager objects
const mgr1 = new Manager('Vikram Reddy', 'Development', 8);
const mgr2 = new Manager('Sneha Patel', 'HR', 5);

console.log('--- Employee Details ---');
emp1.displayInfo();
emp2.displayInfo();
emp3.displayInfo();

console.log('\n--- Manager Details ---');
mgr1.displayInfo();
mgr2.displayInfo();

console.log('\n--- Runtime Polymorphism Demonstration ---');
console.log('Calling work() method on different objects:\n');

// Employee work() method
emp1.work();
emp2.work();
emp3.work();

console.log();

// Manager work() method (overridden)
mgr1.work();
mgr2.work();

console.log('\n--- Manager-specific methods ---');
mgr1.conductMeeting();
mgr2.conductMeeting();

console.log('\n--- Polymorphism Array Example ---');
const employees = [emp1, mgr1, emp2, mgr2, emp3];

console.log('Iterating through mixed array:');
employees.forEach(employee => {
    employee.work(); // Same method name, different behavior
});

console.log('\n--- Key Concepts Demonstrated ---');
console.log('✓ Inheritance: Manager extends Employee');
console.log('✓ Method Overriding: work() behaves differently');
console.log('✓ Runtime Polymorphism: Same method, different implementations');
console.log('✓ super keyword: Calling parent class methods');
