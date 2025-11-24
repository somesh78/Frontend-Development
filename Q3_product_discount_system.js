"use strict";

/**
 * Q3. Product Discount System
 * - Constructor function with prototype method
 * - Demonstrates abstraction
 */

// Product constructor function
function Product(name, price) {
    this.name = name;
    this.price = price;
}

// Add prototype method for applying discount
Product.prototype.applyDiscount = function(percent) {
    if (percent < 0 || percent > 100) {
        throw new Error('Discount percent must be between 0 and 100');
    }
    
    const discountAmount = (this.price * percent) / 100;
    const newPrice = this.price - discountAmount;
    
    console.log(`\n${this.name}:`);
    console.log(`  Original Price: ₹${this.price}`);
    console.log(`  Discount: ${percent}%`);
    console.log(`  Discount Amount: ₹${discountAmount.toFixed(2)}`);
    console.log(`  Final Price: ₹${newPrice.toFixed(2)}`);
    
    return newPrice;
};

// Add prototype method to display product info
Product.prototype.displayInfo = function() {
    console.log(`Product: ${this.name} - Price: ₹${this.price}`);
};

console.log('=== Product Discount System ===\n');

// Create 3 products
const product1 = new Product('Laptop', 50000);
const product2 = new Product('Smartphone', 25000);
const product3 = new Product('Headphones', 2000);

console.log('--- Original Products ---');
product1.displayInfo();
product2.displayInfo();
product3.displayInfo();

console.log('\n--- Applying Discounts ---');

// Apply different discounts
const laptop_discounted = product1.applyDiscount(15);
const phone_discounted = product2.applyDiscount(20);
const headphones_discounted = product3.applyDiscount(10);

console.log('\n--- Final Summary ---');
console.log(`Total Original Price: ₹${product1.price + product2.price + product3.price}`);
console.log(`Total Discounted Price: ₹${(laptop_discounted + phone_discounted + headphones_discounted).toFixed(2)}`);
console.log(`Total Savings: ₹${(product1.price + product2.price + product3.price - (laptop_discounted + phone_discounted + headphones_discounted)).toFixed(2)}`);

console.log('\n--- Abstraction Demonstration ---');
console.log('✓ User doesn\'t need to know discount calculation logic');
console.log('✓ Simply call applyDiscount(percent) - implementation is hidden');
console.log('✓ Prototype method is reusable for all Product instances');
console.log('✓ Changes to discount logic affect all products automatically');
