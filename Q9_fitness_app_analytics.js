"use strict";

/**
 * Q9. Fitness App Analytics
 * - getActiveUsers() using filter()
 * - getAverageCalories() using reduce()
 * - getUserSummary() using map()
 * - Error handling for empty dataset
 */

// User workout data
const workoutData = [
    { user: "A", steps: 8000, calories: 300 },
    { user: "B", steps: 12000, calories: 500 },
    { user: "C", steps: 4000, calories: 200 }
];

class FitnessAnalytics {
    constructor(data) {
        if (!data || data.length === 0) {
            throw new Error('Dataset cannot be empty');
        }
        this.data = data;
    }

    // Get users with steps > 7000
    getActiveUsers() {
        const activeUsers = this.data.filter(user => user.steps > 7000);
        
        console.log('\n--- Active Users (Steps > 7000) ---');
        console.log(`Found ${activeUsers.length} active users:\n`);
        
        activeUsers.forEach(user => {
            console.log(`User ${user.user}: ${user.steps} steps, ${user.calories} calories`);
        });
        
        return activeUsers;
    }

    // Calculate average calories using reduce()
    getAverageCalories() {
        const totalCalories = this.data.reduce((sum, user) => {
            return sum + user.calories;
        }, 0);
        
        const average = totalCalories / this.data.length;
        
        console.log('\n--- Average Calories Burned ---');
        console.log(`Total Calories: ${totalCalories}`);
        console.log(`Total Users: ${this.data.length}`);
        console.log(`Average: ${average.toFixed(2)} calories per user`);
        
        return average;
    }

    // Format user data as messages using map()
    getUserSummary() {
        const summaries = this.data.map(user => {
            let activityLevel;
            
            if (user.steps >= 10000) {
                activityLevel = 'Excellent';
            } else if (user.steps >= 7000) {
                activityLevel = 'Good';
            } else if (user.steps >= 5000) {
                activityLevel = 'Average';
            } else {
                activityLevel = 'Needs Improvement';
            }
            
            return `User ${user.user}: ${user.steps} steps, ${user.calories} cal - ${activityLevel}`;
        });
        
        console.log('\n--- User Summary ---');
        summaries.forEach(summary => console.log(summary));
        
        return summaries;
    }

    // Generate full analytics report
    generateReport() {
        console.log('\n========================================');
        console.log('      FITNESS ANALYTICS REPORT');
        console.log('========================================');
        
        // Display all data
        console.log('\n--- All Users Data ---');
        this.data.forEach(user => {
            console.log(`User ${user.user}: ${user.steps} steps, ${user.calories} calories`);
        });
        
        // Get active users
        const activeUsers = this.getActiveUsers();
        
        // Get average calories
        const avgCalories = this.getAverageCalories();
        
        // Get user summaries
        const summaries = this.getUserSummary();
        
        // Additional statistics
        console.log('\n--- Additional Statistics ---');
        
        const totalSteps = this.data.reduce((sum, user) => sum + user.steps, 0);
        const avgSteps = totalSteps / this.data.length;
        console.log(`Average Steps: ${avgSteps.toFixed(0)}`);
        
        const maxSteps = Math.max(...this.data.map(u => u.steps));
        const topUser = this.data.find(u => u.steps === maxSteps);
        console.log(`Top Performer: User ${topUser.user} with ${maxSteps} steps`);
        
        const minSteps = Math.min(...this.data.map(u => u.steps));
        const needsMotivation = this.data.find(u => u.steps === minSteps);
        console.log(`Needs Motivation: User ${needsMotivation.user} with ${minSteps} steps`);
        
        console.log('\n========================================\n');
    }
}

console.log('=== Fitness App Analytics ===');

// Test with valid data
console.log('\n--- Test Case 1: Valid Dataset ---');
try {
    const analytics = new FitnessAnalytics(workoutData);
    analytics.generateReport();
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

// Test with empty dataset
console.log('\n--- Test Case 2: Empty Dataset (Error) ---');
try {
    const emptyAnalytics = new FitnessAnalytics([]);
    emptyAnalytics.generateReport();
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
    console.log('Cannot generate analytics for empty dataset.\n');
}

// Test with null dataset
console.log('--- Test Case 3: Null Dataset (Error) ---');
try {
    const nullAnalytics = new FitnessAnalytics(null);
    nullAnalytics.generateReport();
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
    console.log('Please provide valid workout data.\n');
}

// Test with additional data
console.log('--- Test Case 4: Extended Dataset ---');
const extendedData = [
    { user: "A", steps: 8000, calories: 300 },
    { user: "B", steps: 12000, calories: 500 },
    { user: "C", steps: 4000, calories: 200 },
    { user: "D", steps: 15000, calories: 650 },
    { user: "E", steps: 6500, calories: 280 },
    { user: "F", steps: 9500, calories: 420 }
];

try {
    const extendedAnalytics = new FitnessAnalytics(extendedData);
    extendedAnalytics.generateReport();
} catch (error) {
    console.error(`✗ Error: ${error.message}`);
}

console.log('--- Key Features ---');
console.log('✓ filter() for finding active users');
console.log('✓ reduce() for calculating averages');
console.log('✓ map() for formatting user summaries');
console.log('✓ Error handling for empty datasets');
console.log('✓ Comprehensive analytics report');
