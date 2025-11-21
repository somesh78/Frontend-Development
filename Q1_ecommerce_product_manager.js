// ============================================
// Q1: E-Commerce Product Manager
// ============================================

"use strict";

// Product class with properties and methods
class Product {
    constructor(id, name, price, category) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
    }

    // Method to apply discount
    applyDiscount(percentage) {
        const discount = (this.price * percentage) / 100;
        this.price = this.price - discount;
        return this.price;
    }

    // Method to display product details
    displayDetails() {
        return `ID: ${this.id} | Name: ${this.name} | Price: ₹${this.price.toFixed(2)} | Category: ${this.category}`;
    }
}

// Create multiple product objects
const products = [
    new Product(1, "Laptop", 45000, "Electronics"),
    new Product(2, "Mouse", 500, "Accessories"),
    new Product(3, "Keyboard", 1500, "Accessories"),
    new Product(4, "Monitor", 12000, "Electronics"),
    new Product(5, "Headphones", 800, "Accessories"),
    new Product(6, "Smartphone", 25000, "Electronics"),
    new Product(7, "USB Cable", 200, "Accessories"),
    new Product(8, "Webcam", 3500, "Electronics"),
];

console.log("=== ALL PRODUCTS ===");
products.forEach(product => {
    console.log(product.displayDetails());
});

// Apply 10% discount to a product
console.log("\n=== APPLYING 10% DISCOUNT TO LAPTOP ===");
products[0].applyDiscount(10);
console.log(products[0].displayDetails());

// Filter and display products with price > 1000
console.log("\n=== PRODUCTS WITH PRICE > ₹1000 ===");
const expensiveProducts = products.filter(product => product.price > 1000);
expensiveProducts.forEach(product => {
    console.log(product.displayDetails());
});

console.log(`\nTotal expensive products: ${expensiveProducts.length}`);
