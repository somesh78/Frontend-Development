"use strict";

/**
 * Q5. Ride-Sharing Application
 * - User and Driver classes (inheritance)
 * - Trip class with calculateFare() method
 * - Error handling for invalid distance
 */

class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }

    displayInfo() {
        console.log(`Name: ${this.name}, Rating: ${this.rating}⭐`);
    }
}

class Driver extends User {
    constructor(name, rating, vehicleType, vehicleNumber) {
        super(name, rating);
        this.vehicleType = vehicleType;
        this.vehicleNumber = vehicleNumber;
    }

    displayInfo() {
        super.displayInfo();
        console.log(`Vehicle: ${this.vehicleType} (${this.vehicleNumber})`);
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance, driver) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
        this.driver = driver;
    }

    calculateFare() {
        // Validate distance
        if (this.distance === undefined || this.distance === null) {
            throw new Error('Distance not provided');
        }

        if (this.distance < 0) {
            throw new Error('Distance cannot be negative');
        }

        if (this.distance === 0) {
            throw new Error('Distance must be greater than 0');
        }

        // Fare calculation logic
        const baseFare = 50;
        const perKmRate = 12;
        const fare = baseFare + (this.distance * perKmRate);

        return fare;
    }

    displayTripDetails() {
        console.log('\n--- Trip Details ---');
        console.log(`From: ${this.fromLocation}`);
        console.log(`To: ${this.toLocation}`);
        console.log(`Distance: ${this.distance} km`);
        console.log('Driver Info:');
        console.log(`  ${this.driver.name} (${this.driver.rating}⭐)`);
        console.log(`  Vehicle: ${this.driver.vehicleType} - ${this.driver.vehicleNumber}`);
    }
}

console.log('=== Ride-Sharing Application ===\n');

// Create drivers
const driver1 = new Driver('Rajesh Kumar', 4.8, 'Sedan', 'KA-01-AB-1234');
const driver2 = new Driver('Suresh Patel', 4.5, 'SUV', 'MH-02-CD-5678');

console.log('--- Available Drivers ---');
driver1.displayInfo();
console.log();
driver2.displayInfo();

// Test Case 1: Valid trip
console.log('\n\n=== Trip 1: Valid Distance ===');
try {
    const trip1 = new Trip('Indiranagar', 'Koramangala', 8, driver1);
    trip1.displayTripDetails();
    const fare = trip1.calculateFare();
    console.log(`\n✓ Fare: ₹${fare}`);
    console.log('Trip booked successfully!');
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

// Test Case 2: Valid trip
console.log('\n\n=== Trip 2: Valid Distance ===');
try {
    const trip2 = new Trip('Whitefield', 'MG Road', 15, driver2);
    trip2.displayTripDetails();
    const fare = trip2.calculateFare();
    console.log(`\n✓ Fare: ₹${fare}`);
    console.log('Trip booked successfully!');
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

// Test Case 3: Negative distance
console.log('\n\n=== Trip 3: Negative Distance (Error) ===');
try {
    const trip3 = new Trip('HSR Layout', 'Jayanagar', -5, driver1);
    trip3.displayTripDetails();
    const fare = trip3.calculateFare();
    console.log(`\n✓ Fare: ₹${fare}`);
    console.log('Trip booked successfully!');
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
    console.log('Please enter a valid distance.');
}

// Test Case 4: Distance not provided
console.log('\n\n=== Trip 4: Distance Not Provided (Error) ===');
try {
    const trip4 = new Trip('Banashankari', 'BTM Layout', undefined, driver2);
    trip4.displayTripDetails();
    const fare = trip4.calculateFare();
    console.log(`\n✓ Fare: ₹${fare}`);
    console.log('Trip booked successfully!');
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
    console.log('Please provide the trip distance.');
}

// Test Case 5: Zero distance
console.log('\n\n=== Trip 5: Zero Distance (Error) ===');
try {
    const trip5 = new Trip('Electronic City', 'Electronic City', 0, driver1);
    trip5.displayTripDetails();
    const fare = trip5.calculateFare();
    console.log(`\n✓ Fare: ₹${fare}`);
    console.log('Trip booked successfully!');
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
    console.log('Distance should be greater than 0 km.');
}

console.log('\n\n--- Fare Calculation Logic ---');
console.log('Base Fare: ₹50');
console.log('Rate: ₹12 per km');
console.log('Formula: Base Fare + (Distance × Rate)');
