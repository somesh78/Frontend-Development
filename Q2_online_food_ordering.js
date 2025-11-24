"use strict";

/**
 * Q2. Online Food Ordering (map + Error Handling)
 * - Uses map() to get price list
 * - Uses reduce() to calculate total
 * - Throws error for invalid items
 */

// Menu with available items
const menu = [
    { id: 1, name: 'Pizza', price: 299 },
    { id: 2, name: 'Burger', price: 149 },
    { id: 3, name: 'Pasta', price: 199 },
    { id: 4, name: 'Biryani', price: 249 },
    { id: 5, name: 'Sandwich', price: 99 },
    { id: 6, name: 'Cold Drink', price: 49 }
];

function calculateBill(orderItems) {
    // Validate if all ordered items exist in menu
    for (let item of orderItems) {
        const menuItem = menu.find(m => m.name === item);
        if (!menuItem) {
            throw new Error(`Invalid item: "${item}" is not available in the menu`);
        }
    }

    // Use map() to get price list
    const priceList = orderItems.map(item => {
        const menuItem = menu.find(m => m.name === item);
        return menuItem.price;
    });

    console.log('Price List:', priceList);

    // Use reduce() to calculate total
    const total = priceList.reduce((sum, price) => sum + price, 0);

    return total;
}

console.log('=== Online Food Ordering System ===\n');

// Display menu
console.log('--- Available Menu ---');
menu.forEach(item => {
    console.log(`${item.id}. ${item.name} - ₹${item.price}`);
});

// Test Case 1: Valid Order
console.log('\n--- Order 1 (Valid) ---');
try {
    const order1 = ['Pizza', 'Burger', 'Cold Drink'];
    console.log('Ordered Items:', order1);
    const total = calculateBill(order1);
    console.log(`Total Bill: ₹${total}`);
    console.log('✓ Order placed successfully!\n');
} catch (error) {
    console.error('✗ Order Failed:', error.message);
}

// Test Case 2: Valid Order with multiple items
console.log('--- Order 2 (Valid) ---');
try {
    const order2 = ['Biryani', 'Pasta', 'Cold Drink', 'Sandwich'];
    console.log('Ordered Items:', order2);
    const total = calculateBill(order2);
    console.log(`Total Bill: ₹${total}`);
    console.log('✓ Order placed successfully!\n');
} catch (error) {
    console.error('✗ Order Failed:', error.message);
}

// Test Case 3: Invalid Order
console.log('--- Order 3 (Invalid Item) ---');
try {
    const order3 = ['Pizza', 'Momos', 'Burger']; // Momos not in menu
    console.log('Ordered Items:', order3);
    const total = calculateBill(order3);
    console.log(`Total Bill: ₹${total}`);
    console.log('✓ Order placed successfully!\n');
} catch (error) {
    console.error('✗ Order Failed:', error.message);
    console.log('Please check the menu and order again.\n');
}

// Test Case 4: Another Invalid Order
console.log('--- Order 4 (Invalid Item) ---');
try {
    const order4 = ['Noodles', 'Burger']; // Noodles not in menu
    console.log('Ordered Items:', order4);
    const total = calculateBill(order4);
    console.log(`Total Bill: ₹${total}`);
    console.log('✓ Order placed successfully!\n');
} catch (error) {
    console.error('✗ Order Failed:', error.message);
    console.log('Please check the menu and order again.\n');
}
