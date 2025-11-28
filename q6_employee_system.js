// Q6: Employee Management System (Classes + Object Methods)
// Author: Student Name
// Date: November 28, 2025

/**
 * Employee class to represent company employees
 */
class Employee {
    constructor(id, name, department, salary) {
        this.id = id;
        this.name = name;
        this.department = department;
        this.salary = salary; // Monthly salary
    }

    /**
     * Calculate annual salary
     * @returns {number} - Annual salary (12 months)
     */
    getAnnualSalary() {
        return this.salary * 12;
    }

    /**
     * Apply bonus to the salary
     * @param {number} percent - Bonus percentage
     */
    applyBonus(percent) {
        const bonusAmount = (this.salary * percent) / 100;
        this.salary = this.salary + bonusAmount;
        console.log(`✓ ${percent}% bonus applied to ${this.name}. New monthly salary: ₹${this.salary.toFixed(2)}`);
    }

    /**
     * Display employee details
     * @returns {string} - Formatted employee details
     */
    displayDetails() {
        return `ID: ${this.id} | Name: ${this.name} | Department: ${this.department} | Monthly Salary: ₹${this.salary.toFixed(2)} | Annual Salary: ₹${this.getAnnualSalary().toFixed(2)}`;
    }
}

// Create 5 employee objects
const employees = [
    new Employee(101, "Rajesh Kumar", "Engineering", 75000),
    new Employee(102, "Priya Sharma", "Marketing", 60000),
    new Employee(103, "Amit Patel", "Sales", 55000),
    new Employee(104, "Sneha Reddy", "HR", 50000),
    new Employee(105, "Vikram Singh", "Engineering", 80000)
];

// Display all employees
console.log("=== EMPLOYEE MANAGEMENT SYSTEM ===\n");
console.log("=== All Employees ===");
employees.forEach(employee => {
    console.log(employee.displayDetails());
});

// Calculate annual salary for each employee
console.log("\n=== Annual Salary Breakdown ===");
employees.forEach(employee => {
    console.log(`${employee.name}: ₹${employee.getAnnualSalary().toFixed(2)}`);
});

// Use reduce() to calculate total annual payout of the company
const totalAnnualPayout = employees.reduce((total, employee) => {
    return total + employee.getAnnualSalary();
}, 0);

console.log("\n=== Company Financial Summary ===");
console.log(`Total Number of Employees: ${employees.length}`);
console.log(`Total Annual Payout: ₹${totalAnnualPayout.toFixed(2)}`);
console.log(`Average Annual Salary: ₹${(totalAnnualPayout / employees.length).toFixed(2)}`);

// Calculate total monthly payout
const totalMonthlyPayout = employees.reduce((total, employee) => {
    return total + employee.salary;
}, 0);
console.log(`Total Monthly Payout: ₹${totalMonthlyPayout.toFixed(2)}`);

// Example: Apply bonus to specific employees
console.log("\n=== Applying Performance Bonuses ===");
employees[0].applyBonus(10); // 10% bonus to Rajesh
employees[4].applyBonus(15); // 15% bonus to Vikram

// Calculate new total after bonuses
const newTotalAnnualPayout = employees.reduce((total, employee) => {
    return total + employee.getAnnualSalary();
}, 0);

console.log("\n=== Updated Company Financial Summary (After Bonuses) ===");
console.log(`New Total Annual Payout: ₹${newTotalAnnualPayout.toFixed(2)}`);
console.log(`Increase in Annual Payout: ₹${(newTotalAnnualPayout - totalAnnualPayout).toFixed(2)}`);

// Group employees by department
console.log("\n=== Department-wise Analysis ===");
const departmentGroups = employees.reduce((groups, employee) => {
    const dept = employee.department;
    if (!groups[dept]) {
        groups[dept] = [];
    }
    groups[dept].push(employee);
    return groups;
}, {});

Object.keys(departmentGroups).forEach(dept => {
    const deptEmployees = departmentGroups[dept];
    const deptTotal = deptEmployees.reduce((sum, emp) => sum + emp.getAnnualSalary(), 0);
    console.log(`${dept}: ${deptEmployees.length} employee(s) | Total Annual Cost: ₹${deptTotal.toFixed(2)}`);
});

// Find highest and lowest paid employees
const highestPaid = employees.reduce((max, employee) => 
    employee.salary > max.salary ? employee : max
);

const lowestPaid = employees.reduce((min, employee) => 
    employee.salary < min.salary ? employee : min
);

console.log("\n=== Salary Analysis ===");
console.log(`Highest Paid Employee: ${highestPaid.name} (₹${highestPaid.salary.toFixed(2)}/month)`);
console.log(`Lowest Paid Employee: ${lowestPaid.name} (₹${lowestPaid.salary.toFixed(2)}/month)`);
