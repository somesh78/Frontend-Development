"use strict";

/**
 * Q1. Student Result Processing (reduce + Classes)
 * - Calculate average using reduce()
 * - Return grade based on average
 */

class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        // Use reduce to calculate sum of all marks
        const total = this.marks.reduce((sum, mark) => sum + mark, 0);
        const average = total / this.marks.length;
        return average;
    }

    getGrade() {
        const average = this.calculateAverage();
        
        if (average >= 90) {
            return 'A';
        } else if (average >= 75) {
            return 'B';
        } else if (average >= 50) {
            return 'C';
        } else {
            return 'F';
        }
    }

    displayResult() {
        const average = this.calculateAverage();
        const grade = this.getGrade();
        
        console.log(`\n--- ${this.name}'s Result ---`);
        console.log(`Marks: [${this.marks.join(', ')}]`);
        console.log(`Average: ${average.toFixed(2)}`);
        console.log(`Grade: ${grade}`);
    }
}

// Test the class for 3 students
console.log('=== Student Result Processing System ===\n');

const student1 = new Student('Rahul Sharma', [85, 92, 88, 90, 87]);
const student2 = new Student('Priya Singh', [78, 82, 75, 80, 77]);
const student3 = new Student('Amit Kumar', [45, 52, 48, 55, 50]);

student1.displayResult();
student2.displayResult();
student3.displayResult();

console.log('\n=== Grade Distribution ===');
console.log('A: 90+, B: 75-89, C: 50-74, F: Below 50');
