"use strict";

/**
 * Q7. Banking Application
 * - Private field #balance
 * - deposit() and withdraw() methods
 * - Error handling for insufficient balance
 */

class BankAccount {
    #balance; // Private field

    constructor(accountHolder, initialBalance = 0) {
        this.accountHolder = accountHolder;
        
        if (initialBalance < 0) {
            throw new Error('Initial balance cannot be negative');
        }
        
        this.#balance = initialBalance;
        console.log(`\n✓ Account created for ${accountHolder}`);
        console.log(`Initial Balance: ₹${this.#balance}`);
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error('Deposit amount must be greater than 0');
        }

        this.#balance += amount;
        console.log(`\n✓ Deposited: ₹${amount}`);
        console.log(`New Balance: ₹${this.#balance}`);
        return this.#balance;
    }

    withdraw(amount) {
        if (amount <= 0) {
            throw new Error('Withdrawal amount must be greater than 0');
        }

        if (amount > this.#balance) {
            throw new Error(`Insufficient balance. Available: ₹${this.#balance}, Requested: ₹${amount}`);
        }

        this.#balance -= amount;
        console.log(`\n✓ Withdrawn: ₹${amount}`);
        console.log(`New Balance: ₹${this.#balance}`);
        return this.#balance;
    }

    getBalance() {
        return this.#balance;
    }

    displayAccountInfo() {
        console.log(`\nAccount Holder: ${this.accountHolder}`);
        console.log(`Current Balance: ₹${this.#balance}`);
    }
}

console.log('=== Banking Application ===');

// Create a bank account
const account1 = new BankAccount('Rahul Sharma', 5000);

// Valid Deposits
console.log('\n\n--- Valid Deposits ---');

try {
    account1.deposit(2000);
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

try {
    account1.deposit(1500);
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

account1.displayAccountInfo();

// Valid Withdrawals
console.log('\n\n--- Valid Withdrawals ---');

try {
    account1.withdraw(1000);
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

try {
    account1.withdraw(2000);
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

account1.displayAccountInfo();

// Invalid Withdrawals (handled with try-catch)
console.log('\n\n--- Invalid Withdrawals ---');

console.log('\nAttempt 1: Withdraw ₹10000 (Insufficient balance)');
try {
    account1.withdraw(10000);
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

console.log('\nAttempt 2: Withdraw ₹0 (Invalid amount)');
try {
    account1.withdraw(0);
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

console.log('\nAttempt 3: Withdraw -₹500 (Negative amount)');
try {
    account1.withdraw(-500);
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

account1.displayAccountInfo();

// Invalid Deposits
console.log('\n\n--- Invalid Deposits ---');

console.log('\nAttempt 1: Deposit ₹0');
try {
    account1.deposit(0);
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

console.log('\nAttempt 2: Deposit -₹1000');
try {
    account1.deposit(-1000);
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

// Demonstrate private field
console.log('\n\n--- Private Field Demonstration ---');
console.log('Attempting to access #balance directly:');
console.log('account1.#balance =', typeof account1.balance); // undefined
console.log('✓ Private field is protected - can only access via getBalance()');
console.log(`Current Balance (via getBalance()): ₹${account1.getBalance()}`);

// Create another account
console.log('\n\n--- Creating Another Account ---');
const account2 = new BankAccount('Priya Singh', 10000);

try {
    account2.deposit(5000);
    account2.withdraw(3000);
    account2.withdraw(8000);
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

account2.displayAccountInfo();

console.log('\n\n--- Key Features ---');
console.log('✓ Private field #balance - cannot be accessed directly');
console.log('✓ Error handling for invalid operations');
console.log('✓ Encapsulation - balance is protected');
console.log('✓ try-catch blocks handle errors gracefully');
