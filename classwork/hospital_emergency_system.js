 // ============================================
// HOSPITAL EMERGENCY SYSTEM
// ============================================

// Utility function to simulate random delays
function getRandomDelay(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min) * 1000;
}

// Utility function to simulate random success/failure
function mayFail() {
    return Math.random() > 0.2; // 80% success rate
}

// Step 1: Register Patient
function registerPatient() {
    return new Promise((resolve, reject) => {
        const delay = getRandomDelay(1, 2);
        console.log(`Registering patient... (${delay / 1000}s)`);
        
        setTimeout(() => {
            if (mayFail()) {
                console.log("✓ Patient registered successfully");
                resolve("Patient registered");
            } else {
                reject("Failed to register patient");
            }
        }, delay);
    });
}

// Step 2: Assign Doctor
function assignDoctor() {
    return new Promise((resolve, reject) => {
        const delay = getRandomDelay(1, 2);
        console.log(`Assigning doctor... (${delay / 1000}s)`);
        
        setTimeout(() => {
            if (mayFail()) {
                console.log("✓ Doctor assigned successfully");
                resolve("Doctor assigned");
            } else {
                reject("Failed to assign doctor");
            }
        }, delay);
    });
}

// Step 3: Start Diagnosis
function startDiagnosis() {
    return new Promise((resolve, reject) => {
        const delay = getRandomDelay(1, 2);
        console.log(`Starting diagnosis... (${delay / 1000}s)`);
        
        setTimeout(() => {
            if (mayFail()) {
                console.log("✓ Diagnosis completed successfully");
                resolve("Diagnosis completed");
            } else {
                reject("Failed to complete diagnosis");
            }
        }, delay);
    });
}

// Step 4: Start Treatment
function startTreatment() {
    return new Promise((resolve, reject) => {
        const delay = getRandomDelay(1, 2);
        console.log(`Starting treatment... (${delay / 1000}s)`);
        
        setTimeout(() => {
            if (mayFail()) {
                console.log("✓ Treatment completed successfully");
                resolve("Treatment completed");
            } else {
                reject("Failed to complete treatment");
            }
        }, delay);
    });
}

// ============================================
// EMERGENCY HANDLING PROCESS
// ============================================

async function handleEmergency() {
    console.log("\n🚨 EMERGENCY PATIENT HANDLING STARTED 🚨\n");
    console.log("=".repeat(50));
    
    try {
        // Execute all steps in sequence
        await registerPatient();
        await assignDoctor();
        await startDiagnosis();
        await startTreatment();
        
        // If all steps succeed
        console.log("=".repeat(50));
        console.log("\n✅ Patient is treated successfully!\n");
    } catch (error) {
        // If any step fails
        console.log("=".repeat(50));
        console.log(`\n❌ Emergency handling failed!`);
        console.log(`Reason: ${error}\n`);
    }
}

// Run the emergency handling system
handleEmergency();
