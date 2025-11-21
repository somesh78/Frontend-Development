"use strict";

// ============================================
// Q2 - Employee Bonus Calculator
// ============================================

const employees = [
    { name: "Amit", salary: "45000", years: "5" },
    { name: "Sara", salary: "38000", years: "2" },
    { name: "Kiran", salary: "52000", years: "7" }
];

console.log("=".repeat(60));
console.log("Q2 - EMPLOYEE BONUS CALCULATOR");
console.log("=".repeat(60));

console.log("\n--- PROCESSING EMPLOYEES ---\n");

// Process each employee with error handling
for (let i = 0; i < employees.length; i++) {
    try {
        const employee = employees[i];
        
        // Validate employee object exists
        if (!employee) {
            throw new Error("Employee data is null or undefined");
        }
        
        // Validate required properties
        if (!employee.name) {
            throw new Error("Missing employee name");
        }
        if (!employee.salary) {
            throw new Error(`Missing salary for employee: ${employee.name}`);
        }
        if (!employee.years) {
            throw new Error(`Missing years of service for employee: ${employee.name}`);
        }
        
        // Convert salary and years to numbers
        const salary = Number(employee.salary);
        const years = Number(employee.years);
        
        // Validate conversions
        if (isNaN(salary)) {
            throw new Error(`Invalid salary value for ${employee.name}: ${employee.salary}`);
        }
        if (isNaN(years)) {
            throw new Error(`Invalid years value for ${employee.name}: ${employee.years}`);
        }
        
        // Calculate bonus based on years of service
        // 10% bonus if years > 3, otherwise 5%
        let bonus;
        let bonusRate;
        
        if (years > 3) {
            bonus = salary * 0.1;
            bonusRate = "10%";
        } else {
            bonus = salary * 0.05;
            bonusRate = "5%";
        }
        
        // Calculate total compensation
        const totalCompensation = salary + bonus;
        
        // Print formatted details using template strings
        console.log(`Employee #${i + 1}`);
        console.log("-".repeat(50));
        console.log(`Name:              ${employee.name}`);
        console.log(`Base Salary:       ₹${salary.toLocaleString()}`);
        console.log(`Years of Service:  ${years} years`);
        console.log(`Bonus Rate:        ${bonusRate}`);
        console.log(`Bonus Amount:      ₹${bonus.toLocaleString()}`);
        console.log(`Total Compensation: ₹${totalCompensation.toLocaleString()}`);
        console.log(`Status:            ✓ Processed Successfully`);
        console.log("");
        
    } catch (error) {
        // Handle any errors during processing
        console.log(`Employee #${i + 1}`);
        console.log("-".repeat(50));
        console.log(`Status: ✗ ERROR`);
        console.log(`Error Message: ${error.message}`);
        console.log("");
    }
}

console.log("=".repeat(60));
console.log("BONUS CALCULATION COMPLETE");
console.log("=".repeat(60));

/*
 * EXPLANATION:
 * - "use strict" enforces stricter parsing and error handling
 * - Prevents implicit global variables
 * - All variables must be declared before use
 * - Makes debugging easier by catching common mistakes
 */
