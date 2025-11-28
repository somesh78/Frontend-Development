// Q1: E-Commerce Product Manager (Classes + Objects)
// Author: Student Name
// Date: November 28, 2025

/**
 * Product class to represent e-commerce products
 */
class Product {
    constructor(id, name, price, category) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
    }

    /**
     * Apply discount to the product price
     * @param {number} percentage - Discount percentage (e.g., 10 for 10%)
     */
    applyDiscount(percentage) {
        const discountAmount = (this.price * percentage) / 100;
        this.price = this.price - discountAmount;
        console.log(`Discount of ${percentage}% applied. New price: ₹${this.price.toFixed(2)}`);
    }

    /**
     * Display product details in a formatted string
     * @returns {string} - Formatted product details
     */
    displayDetails() {
        return `ID: ${this.id} | Name: ${this.name} | Price: ₹${this.price.toFixed(2)} | Category: ${this.category}`;
    }
}

// Create multiple product objects
const products = [
    new Product(1, "Laptop", 55000, "Electronics"),
    new Product(2, "Mouse", 500, "Accessories"),
    new Product(3, "Keyboard", 1500, "Accessories"),
    new Product(4, "Monitor", 12000, "Electronics"),
    new Product(5, "Headphones", 2500, "Audio"),
    new Product(6, "Smartphone", 25000, "Electronics"),
    new Product(7, "USB Cable", 200, "Accessories"),
    new Product(8, "Webcam", 3500, "Electronics")
];

// Display all products
console.log("=== All Products ===");
products.forEach(product => {
    console.log(product.displayDetails());
});

// Filter and display products with price > 1000
console.log("\n=== Products with Price > ₹1000 ===");
const expensiveProducts = products.filter(product => product.price > 1000);
expensiveProducts.forEach(product => {
    console.log(product.displayDetails());
});

// Example: Apply discount to a product
console.log("\n=== Applying 10% Discount to Laptop ===");
products[0].applyDiscount(10);
console.log(products[0].displayDetails());
