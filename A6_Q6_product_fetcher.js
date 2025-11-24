// ============================================
// Q6 - E-Commerce Dashboard: Product Card Fetcher
// ============================================

"use strict";

console.log("========================================");
console.log("E-COMMERCE PRODUCT FETCHER");
console.log("========================================\n");

/**
 * VERSION 1: Using .then() and .catch()
 */
function fetchProductsWithThen() {
    console.log("🔍 Fetching products from Fake Store API...\n");
    
    fetch('https://fakestoreapi.com/products')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(products => {
            console.log(`✅ Successfully fetched ${products.length} products!\n`);
            console.log("========================================");
            console.log("PRODUCT CATALOG");
            console.log("========================================\n");
            
            // Display each product
            products.forEach((product, index) => {
                console.log(`Product ${index + 1}:`);
                console.log(`  Title: ${product.title}`);
                console.log(`  Price: $${product.price}`);
                console.log(`  Category: ${product.category}`);
                console.log(`  Rating: ${product.rating.rate} ⭐ (${product.rating.count} reviews)`);
                console.log(`  Image: ${product.image}`);
                console.log("  " + "-".repeat(60));
            });
            
            // Display summary
            console.log("\n📊 SUMMARY:");
            const categories = [...new Set(products.map(p => p.category))];
            console.log(`   Total Products: ${products.length}`);
            console.log(`   Categories: ${categories.join(", ")}`);
            console.log(`   Price Range: $${Math.min(...products.map(p => p.price))} - $${Math.max(...products.map(p => p.price))}`);
        })
        .catch(error => {
            console.error("❌ Failed to load products. Please try again.");
            console.error("Error details:", error.message);
        })
        .finally(() => {
            console.log("\n========================================");
            console.log("Operation completed");
            console.log("========================================\n");
            
            // Start async/await version after 2 seconds
            setTimeout(() => {
                fetchProductsWithAsyncAwait();
            }, 2000);
        });
}

/**
 * VERSION 2: Using async/await with try/catch
 */
async function fetchProductsWithAsyncAwait() {
    console.log("========================================");
    console.log("FETCHING PRODUCTS (ASYNC/AWAIT VERSION)");
    console.log("========================================\n");
    
    try {
        console.log("🔍 Fetching products from Fake Store API...\n");
        
        const response = await fetch('https://fakestoreapi.com/products');
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const products = await response.json();
        
        console.log(`✅ Successfully fetched ${products.length} products!\n`);
        
        // Display products in a table format (first 5 products)
        console.log("📦 FEATURED PRODUCTS (First 5):");
        console.table(
            products.slice(0, 5).map(product => ({
                Title: product.title.substring(0, 40) + "...",
                Price: `$${product.price}`,
                Category: product.category,
                Rating: `${product.rating.rate} ⭐`
            }))
        );
        
        // Category-wise breakdown
        console.log("\n📊 CATEGORY BREAKDOWN:");
        const categoryGroups = products.reduce((acc, product) => {
            acc[product.category] = (acc[product.category] || 0) + 1;
            return acc;
        }, {});
        
        Object.entries(categoryGroups).forEach(([category, count]) => {
            console.log(`   ${category}: ${count} products`);
        });
        
        // Price statistics
        const prices = products.map(p => p.price);
        const avgPrice = (prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2);
        
        console.log("\n💰 PRICE STATISTICS:");
        console.log(`   Average Price: $${avgPrice}`);
        console.log(`   Lowest Price: $${Math.min(...prices)}`);
        console.log(`   Highest Price: $${Math.max(...prices)}`);
        
    } catch (error) {
        console.error("\n❌ Failed to load products. Please try again.");
        console.error("Error details:", error.message);
    } finally {
        console.log("\n========================================");
        console.log("Fetch operation completed");
        console.log("========================================");
    }
}

/**
 * BONUS: Function to create HTML product cards
 * This would work in a browser environment with a DOM
 */
function createProductCards(products) {
    // This function is for browser environment only
    // Uncomment and use in an HTML file
    
    /*
    const container = document.getElementById('products-container');
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p class="price">$${product.price}</p>
            <p class="category">${product.category}</p>
            <p class="rating">${product.rating.rate} ⭐ (${product.rating.count} reviews)</p>
            <button>Add to Cart</button>
        `;
        container.appendChild(card);
    });
    */
    
    console.log("\n💡 TIP: To create HTML product cards:");
    console.log("   1. Create an HTML file with a <div id='products-container'>");
    console.log("   2. Include this script in the HTML file");
    console.log("   3. Call createProductCards(products) in the browser");
}

// Start fetching products
fetchProductsWithThen();

/**
 * NOTES:
 * 
 * 1. This script requires internet connection to fetch data
 * 2. Run this in Node.js (v18+) or browser console
 * 3. For Node.js versions below 18, you may need to install node-fetch
 * 4. The Fake Store API is a free REST API for testing and prototyping
 * 
 * API DETAILS:
 * - Base URL: https://fakestoreapi.com
 * - Endpoints: /products, /products/:id, /products/categories
 * - No authentication required
 * - Rate limit: Reasonable for testing purposes
 */
