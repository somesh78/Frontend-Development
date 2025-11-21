// ============================================
// Q6: Employee Management System
// ============================================

"use strict";

// Employee class with properties and methods
class Employee {
    constructor(id, name, department, salary) {
        this.id = id;
        this.name = name;
        this.department = department;
        this.salary = salary;
    }

    // Method to calculate annual salary
    getAnnualSalary() {
        return this.salary * 12;
    }

    // Method to apply bonus percentage
    applyBonus(percent) {
        const bonus = (this.salary * percent) / 100;
        this.salary = this.salary + bonus;
        return this.salary;
    }

    // Display employee details
    displayDetails() {
        return `ID: ${this.id} | Name: ${this.name} | Department: ${this.department} | Monthly Salary: ₹${this.salary.toFixed(2)} | Annual Salary: ₹${this.getAnnualSalary().toFixed(2)}`;
    }
}

// Create 5 employee objects
const employees = [
    new Employee(101, "Rahul Sharma", "IT", 50000),
    new Employee(102, "Priya Singh", "HR", 45000),
    new Employee(103, "Amit Kumar", "Finance", 55000),
    new Employee(104, "Sneha Patel", "Marketing", 48000),
    new Employee(105, "Vikram Reddy", "IT", 60000),
];

console.log("=== ALL EMPLOYEES ===");
employees.forEach(employee => {
    console.log(employee.displayDetails());
});

// Calculate annual salary for each employee
console.log("\n=== ANNUAL SALARIES ===");
employees.forEach(employee => {
    console.log(`${employee.name}: ₹${employee.getAnnualSalary().toFixed(2)}`);
});

// Apply bonus to specific employees
console.log("\n=== APPLYING BONUSES ===");
employees[0].applyBonus(10); // 10% bonus to Rahul
employees[2].applyBonus(15); // 15% bonus to Amit
employees[4].applyBonus(12); // 12% bonus to Vikram

console.log("Rahul Sharma - New Monthly Salary: ₹" + employees[0].salary.toFixed(2));
console.log("Amit Kumar - New Monthly Salary: ₹" + employees[2].salary.toFixed(2));
console.log("Vikram Reddy - New Monthly Salary: ₹" + employees[4].salary.toFixed(2));

// Calculate total annual payout using reduce()
const totalAnnualPayout = employees.reduce((total, employee) => {
    return total + employee.getAnnualSalary();
}, 0);

console.log("\n=== COMPANY FINANCIAL SUMMARY ===");
console.log(`Total Employees: ${employees.length}`);
console.log(`Total Annual Payout: ₹${totalAnnualPayout.toFixed(2)}`);
console.log(`Average Annual Salary: ₹${(totalAnnualPayout / employees.length).toFixed(2)}`);

// Group employees by department
console.log("\n=== DEPARTMENT-WISE BREAKDOWN ===");
const departmentGroups = employees.reduce((groups, employee) => {
    const dept = employee.department;
    if (!groups[dept]) {
        groups[dept] = [];
    }
    groups[dept].push(employee);
    return groups;
}, {});

for (const dept in departmentGroups) {
    const deptEmployees = departmentGroups[dept];
    const deptTotal = deptEmployees.reduce((sum, emp) => sum + emp.getAnnualSalary(), 0);
    console.log(`${dept}: ${deptEmployees.length} employees, Annual Payout: ₹${deptTotal.toFixed(2)}`);
}
