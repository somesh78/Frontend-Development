"use strict";

/**
 * Q6. E-Commerce Inventory System
 * - filter() for low stock products
 * - sort() for price sorting
 * - reduce() for total inventory value
 * - reduce() for grouping by category
 */

// Product inventory
const products = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 50000, stock: 5 },
    { id: 2, name: 'Smartphone', category: 'Electronics', price: 25000, stock: 3 },
    { id: 3, name: 'Headphones', category: 'Electronics', price: 2000, stock: 15 },
    { id: 4, name: 'T-Shirt', category: 'Clothing', price: 500, stock: 2 },
    { id: 5, name: 'Jeans', category: 'Clothing', price: 1500, stock: 8 },
    { id: 6, name: 'Shoes', category: 'Clothing', price: 3000, stock: 4 },
    { id: 7, name: 'Watch', category: 'Accessories', price: 5000, stock: 6 },
    { id: 8, name: 'Wallet', category: 'Accessories', price: 800, stock: 1 },
    { id: 9, name: 'Belt', category: 'Accessories', price: 600, stock: 10 },
    { id: 10, name: 'Tablet', category: 'Electronics', price: 30000, stock: 3 }
];

// 1. Get low stock products (stock <= 5)
function getLowStockProducts() {
    return products.filter(product => product.stock <= 5);
}

// 2. Sort products by price
function sortProductsByPrice(ascending = true) {
    // Create a copy to avoid modifying original array
    const sortedProducts = [...products];
    
    return sortedProducts.sort((a, b) => {
        return ascending ? a.price - b.price : b.price - a.price;
    });
}

// 3. Calculate total inventory value
function calculateTotalInventoryValue() {
    return products.reduce((total, product) => {
        return total + (product.price * product.stock);
    }, 0);
}

// 4. Group products by category
function groupByCategory() {
    return products.reduce((grouped, product) => {
        const category = product.category;
        
        // If category doesn't exist, create an empty array
        if (!grouped[category]) {
            grouped[category] = [];
        }
        
        // Add product to the category
        grouped[category].push(product);
        
        return grouped;
    }, {});
}

console.log('=== E-Commerce Inventory System ===\n');

// Display all products
console.log('--- All Products ---');
products.forEach(p => {
    console.log(`${p.id}. ${p.name} (${p.category}) - ₹${p.price} - Stock: ${p.stock}`);
});

// 1. Low stock products
console.log('\n\n--- Low Stock Products (Stock <= 5) ---');
const lowStockProducts = getLowStockProducts();
console.log(`Found ${lowStockProducts.length} products with low stock:\n`);
lowStockProducts.forEach(p => {
    console.log(`⚠️  ${p.name} - Only ${p.stock} left in stock`);
});

// 2. Sort by price (ascending)
console.log('\n\n--- Products Sorted by Price (Low to High) ---');
const sortedAsc = sortProductsByPrice(true);
sortedAsc.forEach(p => {
    console.log(`${p.name} - ₹${p.price}`);
});

// Sort by price (descending)
console.log('\n\n--- Products Sorted by Price (High to Low) ---');
const sortedDesc = sortProductsByPrice(false);
sortedDesc.forEach(p => {
    console.log(`${p.name} - ₹${p.price}`);
});

// 3. Total inventory value
console.log('\n\n--- Total Inventory Value ---');
const totalValue = calculateTotalInventoryValue();
console.log(`Total Value: ₹${totalValue.toLocaleString()}`);

// Breakdown by category
console.log('\nValue Breakdown:');
const grouped = groupByCategory();
for (let category in grouped) {
    const categoryValue = grouped[category].reduce((sum, p) => {
        return sum + (p.price * p.stock);
    }, 0);
    console.log(`  ${category}: ₹${categoryValue.toLocaleString()}`);
}

// 4. Group by category
console.log('\n\n--- Products Grouped by Category ---');
for (let category in grouped) {
    console.log(`\n${category} (${grouped[category].length} products):`);
    grouped[category].forEach(p => {
        console.log(`  • ${p.name} - ₹${p.price} (Stock: ${p.stock})`);
    });
}

// Category statistics
console.log('\n\n--- Category Statistics ---');
for (let category in grouped) {
    const categoryProducts = grouped[category];
    const avgPrice = categoryProducts.reduce((sum, p) => sum + p.price, 0) / categoryProducts.length;
    const totalStock = categoryProducts.reduce((sum, p) => sum + p.stock, 0);
    
    console.log(`\n${category}:`);
    console.log(`  Products: ${categoryProducts.length}`);
    console.log(`  Average Price: ₹${avgPrice.toFixed(2)}`);
    console.log(`  Total Stock: ${totalStock} units`);
}
