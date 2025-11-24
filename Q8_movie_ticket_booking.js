"use strict";

/**
 * Q8. Movie Ticket Booking System
 * - MovieTicket class
 * - OnlineTicket inherits and adds convenienceFee
 * - Prototype method printTicket()
 * - Demonstrates prototype chain
 */

class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }

    displayTicketInfo() {
        console.log(`Movie: ${this.movieName}`);
        console.log(`Seat: ${this.seatNo}`);
        console.log(`Price: ₹${this.price}`);
    }
}

// Add printTicket method to MovieTicket prototype
MovieTicket.prototype.printTicket = function() {
    console.log('\n========================================');
    console.log('           MOVIE TICKET');
    console.log('========================================');
    console.log(`Movie: ${this.movieName}`);
    console.log(`Seat Number: ${this.seatNo}`);
    console.log(`Ticket Price: ₹${this.price}`);
    
    // Check if this is an OnlineTicket (has convenienceFee)
    if (this.convenienceFee !== undefined) {
        console.log(`Convenience Fee: ₹${this.convenienceFee}`);
        console.log(`Total Amount: ₹${this.getTotalAmount()}`);
    }
    
    console.log('========================================');
    console.log('       Thank you for booking!');
    console.log('========================================\n');
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }

    displayTicketInfo() {
        super.displayTicketInfo();
        console.log(`Convenience Fee: ₹${this.convenienceFee}`);
        console.log(`Total Amount: ₹${this.getTotalAmount()}`);
    }
}

console.log('=== Movie Ticket Booking System ===\n');

// Create offline tickets (MovieTicket)
console.log('--- Offline Ticket (Counter Booking) ---');
const offlineTicket1 = new MovieTicket('Pathaan', 'A12', 250);
offlineTicket1.displayTicketInfo();

console.log('\n--- Printing Offline Ticket ---');
offlineTicket1.printTicket();

// Create online tickets (OnlineTicket)
console.log('--- Online Ticket 1 ---');
const onlineTicket1 = new OnlineTicket('Jawan', 'B15', 300, 50);
onlineTicket1.displayTicketInfo();

console.log('\n--- Online Ticket 2 ---');
const onlineTicket2 = new OnlineTicket('Dunki', 'C8', 350, 60);
onlineTicket2.displayTicketInfo();

console.log('\n--- Online Ticket 3 ---');
const onlineTicket3 = new OnlineTicket('Tiger 3', 'D20', 280, 45);
onlineTicket3.displayTicketInfo();

// Demonstrate prototype chain working
console.log('\n\n=== Prototype Chain Demonstration ===');
console.log('Calling printTicket() on OnlineTicket objects:');
console.log('(Method is in MovieTicket.prototype)\n');

onlineTicket1.printTicket();
onlineTicket2.printTicket();
onlineTicket3.printTicket();

// Verify prototype chain
console.log('--- Prototype Chain Verification ---');
console.log('\nChecking if printTicket exists in prototype chain:');
console.log('onlineTicket1.hasOwnProperty("printTicket"):', onlineTicket1.hasOwnProperty('printTicket'));
console.log('MovieTicket.prototype.hasOwnProperty("printTicket"):', MovieTicket.prototype.hasOwnProperty('printTicket'));

console.log('\nPrototype chain:');
console.log('onlineTicket1 → OnlineTicket.prototype → MovieTicket.prototype');

console.log('\nCalling getTotalAmount() (OnlineTicket specific):');
console.log(`Ticket 1 Total: ₹${onlineTicket1.getTotalAmount()}`);
console.log(`Ticket 2 Total: ₹${onlineTicket2.getTotalAmount()}`);
console.log(`Ticket 3 Total: ₹${onlineTicket3.getTotalAmount()}`);

// Summary
console.log('\n\n--- Booking Summary ---');
const allTickets = [onlineTicket1, onlineTicket2, onlineTicket3];
let totalRevenue = 0;

allTickets.forEach((ticket, index) => {
    console.log(`\nOnline Ticket ${index + 1}:`);
    console.log(`  Movie: ${ticket.movieName}`);
    console.log(`  Seat: ${ticket.seatNo}`);
    console.log(`  Total: ₹${ticket.getTotalAmount()}`);
    totalRevenue += ticket.getTotalAmount();
});

console.log(`\nTotal Revenue: ₹${totalRevenue}`);

console.log('\n\n--- Key Concepts Demonstrated ---');
console.log('✓ Class inheritance (OnlineTicket extends MovieTicket)');
console.log('✓ Prototype method (printTicket on MovieTicket.prototype)');
console.log('✓ Prototype chain (OnlineTicket can use printTicket)');
console.log('✓ Method overriding (displayTicketInfo)');
console.log('✓ Additional properties in child class (convenienceFee)');
