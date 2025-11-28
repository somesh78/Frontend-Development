// Q3: Library Management System (Classes + Objects)
// Author: Student Name
// Date: November 28, 2025

/**
 * Book class to represent library books
 */
class Book {
    constructor(title, author, ISBN, isIssued = false) {
        this.title = title;
        this.author = author;
        this.ISBN = ISBN;
        this.isIssued = isIssued;
    }

    /**
     * Issue the book to a user
     * @returns {boolean} - Success status
     */
    issueBook() {
        if (this.isIssued) {
            console.log(`❌ Book "${this.title}" is already issued.`);
            return false;
        } else {
            this.isIssued = true;
            console.log(`✓ Book "${this.title}" has been issued successfully.`);
            return true;
        }
    }

    /**
     * Return the book to the library
     * @returns {boolean} - Success status
     */
    returnBook() {
        if (!this.isIssued) {
            console.log(`❌ Book "${this.title}" was not issued.`);
            return false;
        } else {
            this.isIssued = false;
            console.log(`✓ Book "${this.title}" has been returned successfully.`);
            return true;
        }
    }

    /**
     * Display book details
     * @returns {string} - Formatted book details
     */
    displayDetails() {
        const status = this.isIssued ? "Issued" : "Available";
        return `Title: ${this.title} | Author: ${this.author} | ISBN: ${this.ISBN} | Status: ${status}`;
    }
}

// Create an array of book objects
const library = [
    new Book("The Great Gatsby", "F. Scott Fitzgerald", "978-0-7432-7356-5"),
    new Book("To Kill a Mockingbird", "Harper Lee", "978-0-06-112008-4"),
    new Book("1984", "George Orwell", "978-0-452-28423-4", true), // Already issued
    new Book("Pride and Prejudice", "Jane Austen", "978-0-14-143951-8"),
    new Book("The Catcher in the Rye", "J.D. Salinger", "978-0-316-76948-0"),
    new Book("Harry Potter and the Sorcerer's Stone", "J.K. Rowling", "978-0-439-70818-8"),
    new Book("The Hobbit", "J.R.R. Tolkien", "978-0-547-92822-7", true), // Already issued
    new Book("The Da Vinci Code", "Dan Brown", "978-0-307-47492-3")
];

/**
 * Display all available books (not issued)
 */
function displayAvailableBooks() {
    console.log("=== Available Books ===");
    const availableBooks = library.filter(book => !book.isIssued);
    
    if (availableBooks.length === 0) {
        console.log("No books available at the moment.");
    } else {
        availableBooks.forEach(book => {
            console.log(book.displayDetails());
        });
    }
}

/**
 * Search and issue a book by ISBN
 * @param {string} isbn - ISBN of the book to issue
 */
function issueBookByISBN(isbn) {
    const book = library.find(book => book.ISBN === isbn);
    
    if (book) {
        book.issueBook();
    } else {
        console.log(`❌ No book found with ISBN: ${isbn}`);
    }
}

/**
 * Search and return a book by ISBN
 * @param {string} isbn - ISBN of the book to return
 */
function returnBookByISBN(isbn) {
    const book = library.find(book => book.ISBN === isbn);
    
    if (book) {
        book.returnBook();
    } else {
        console.log(`❌ No book found with ISBN: ${isbn}`);
    }
}

/**
 * Display all books in the library
 */
function displayAllBooks() {
    console.log("=== All Books in Library ===");
    library.forEach(book => {
        console.log(book.displayDetails());
    });
}

// Demonstration
console.log("LIBRARY MANAGEMENT SYSTEM\n");

// Display all books
displayAllBooks();

console.log("\n");

// Display available books
displayAvailableBooks();

console.log("\n=== Book Operations ===");

// Try to issue a book
issueBookByISBN("978-0-14-143951-8");

console.log("");

// Try to issue an already issued book
issueBookByISBN("978-0-452-28423-4");

console.log("");

// Return a book
returnBookByISBN("978-0-452-28423-4");

console.log("");

// Display available books after operations
displayAvailableBooks();

console.log("\n=== Search by ISBN ===");
// Search for a specific book
const searchISBN = "978-0-439-70818-8";
const foundBook = library.find(book => book.ISBN === searchISBN);
if (foundBook) {
    console.log(`Found: ${foundBook.displayDetails()}`);
}
