// ============================================
// Q3: Library Management System
// ============================================

"use strict";

// Book class with properties and methods
class Book {
    constructor(title, author, ISBN, isIssued = false) {
        this.title = title;
        this.author = author;
        this.ISBN = ISBN;
        this.isIssued = isIssued;
    }

    // Method to issue a book
    issueBook() {
        if (this.isIssued) {
            return `Book "${this.title}" is already issued.`;
        } else {
            this.isIssued = true;
            return `Book "${this.title}" has been issued successfully.`;
        }
    }

    // Method to return a book
    returnBook() {
        if (!this.isIssued) {
            return `Book "${this.title}" was not issued.`;
        } else {
            this.isIssued = false;
            return `Book "${this.title}" has been returned successfully.`;
        }
    }

    // Display book details
    displayDetails() {
        const status = this.isIssued ? "Issued" : "Available";
        return `Title: ${this.title} | Author: ${this.author} | ISBN: ${this.ISBN} | Status: ${status}`;
    }
}

// Create an array of book objects
const books = [
    new Book("The Great Gatsby", "F. Scott Fitzgerald", "ISBN001"),
    new Book("To Kill a Mockingbird", "Harper Lee", "ISBN002"),
    new Book("1984", "George Orwell", "ISBN003", true),
    new Book("Pride and Prejudice", "Jane Austen", "ISBN004"),
    new Book("The Catcher in the Rye", "J.D. Salinger", "ISBN005"),
    new Book("Harry Potter", "J.K. Rowling", "ISBN006", true),
    new Book("The Hobbit", "J.R.R. Tolkien", "ISBN007"),
];

console.log("=== ALL BOOKS IN LIBRARY ===");
books.forEach(book => {
    console.log(book.displayDetails());
});

// Display all available books (not issued)
console.log("\n=== AVAILABLE BOOKS ===");
const availableBooks = books.filter(book => !book.isIssued);
availableBooks.forEach(book => {
    console.log(book.displayDetails());
});

console.log(`\nTotal available books: ${availableBooks.length}`);

// Function to search and issue a book by ISBN
function issueBookByISBN(isbn) {
    const book = books.find(book => book.ISBN === isbn);
    
    if (!book) {
        console.log(`\nBook with ISBN "${isbn}" not found in library.`);
        return;
    }
    
    console.log(`\n${book.issueBook()}`);
}

// Function to return a book by ISBN
function returnBookByISBN(isbn) {
    const book = books.find(book => book.ISBN === isbn);
    
    if (!book) {
        console.log(`\nBook with ISBN "${isbn}" not found in library.`);
        return;
    }
    
    console.log(`\n${book.returnBook()}`);
}

// Test issuing and returning books
console.log("\n=== TESTING BOOK OPERATIONS ===");

// Issue a book
issueBookByISBN("ISBN004");

// Try to issue already issued book
issueBookByISBN("ISBN003");

// Return a book
returnBookByISBN("ISBN003");

// Display updated available books
console.log("\n=== UPDATED AVAILABLE BOOKS ===");
const updatedAvailableBooks = books.filter(book => !book.isIssued);
updatedAvailableBooks.forEach(book => {
    console.log(book.displayDetails());
});
