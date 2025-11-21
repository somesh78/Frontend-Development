// ============================================
// Task 1: Library Book Management System
// ============================================

"use strict";

// Book class with properties and methods
class Book {
    constructor(title, author, isbn, isAvailable = true) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.isAvailable = isAvailable;
    }

    // Method to toggle availability status
    toggleStatus() {
        this.isAvailable = !this.isAvailable;
    }

    // Method to display book details
    displayDetails() {
        const status = this.isAvailable ? "Available" : "Borrowed";
        return `Title: "${this.title}" | Author: ${this.author} | ISBN: ${this.isbn} | Status: ${status}`;
    }
}

// Create 3 book objects
const book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", "ISBN-001");
const book2 = new Book("To Kill a Mockingbird", "Harper Lee", "ISBN-002");
const book3 = new Book("1984", "George Orwell", "ISBN-003");

// Store books in an array
const books = [book1, book2, book3];

console.log("=== LIBRARY BOOKS ===");
books.forEach(book => {
    console.log(book.displayDetails());
});

// Convert array to JSON using JSON.stringify()
console.log("\n=== BOOKS AS JSON ===");
const booksJSON = JSON.stringify(books, null, 2);
console.log(booksJSON);

// Use Object.create() to make a historyBook object that inherits from Book's prototype
console.log("\n=== CREATING HISTORY BOOK USING Object.create() ===");
const historyBook = Object.create(Book.prototype);
historyBook.title = "Sapiens: A Brief History of Humankind";
historyBook.author = "Yuval Noah Harari";
historyBook.isbn = "ISBN-004";
historyBook.isAvailable = true;

console.log("History Book created:");
console.log(historyBook.displayDetails());

// Function to simulate borrowing a book
function borrowBook(book) {
    console.log(`\n--- Attempting to borrow: "${book.title}" ---`);
    
    if (book.isAvailable) {
        book.toggleStatus();
        console.log("✓ Book issued");
        console.log(book.displayDetails());
    } else {
        console.log("✗ Not available");
        console.log(book.displayDetails());
    }
}

// Simulate borrowing books
console.log("\n=== SIMULATING BOOK BORROWING ===");

// Borrow book1 (should succeed)
borrowBook(book1);

// Try to borrow book1 again (should fail - not available)
borrowBook(book1);

// Borrow book2 (should succeed)
borrowBook(book2);

// Borrow historyBook (should succeed)
borrowBook(historyBook);

// Try to borrow historyBook again (should fail)
borrowBook(historyBook);

// Display all books status
console.log("\n=== FINAL LIBRARY STATUS ===");
books.forEach(book => {
    console.log(book.displayDetails());
});
console.log(historyBook.displayDetails());

// Return a book
console.log("\n=== RETURNING A BOOK ===");
console.log(`Returning: "${book1.title}"`);
book1.toggleStatus();
console.log(book1.displayDetails());

// Verify historyBook inherits from Book prototype
console.log("\n=== PROTOTYPE VERIFICATION ===");
console.log("historyBook is instance of Book?", historyBook instanceof Book);
console.log("historyBook has toggleStatus method?", typeof historyBook.toggleStatus === 'function');
console.log("historyBook has displayDetails method?", typeof historyBook.displayDetails === 'function');
