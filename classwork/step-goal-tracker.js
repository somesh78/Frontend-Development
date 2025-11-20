/* Step Goal Tracker
   
   Goal: 10,000 steps per day
   
   Uses comparison and ternary operators:
   - steps >= 10000 → "Goal Achieved"
   - else → "Keep Going"
*/

const GOAL = 10000;

document.getElementById('stepForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get input value
  const steps = parseInt(document.getElementById('steps').value);
  
  // Validate input
  if (isNaN(steps) || steps < 0) {
    alert('Please enter a valid number of steps.');
    return;
  }
  
  // Calculate percentage
  const percentage = Math.min((steps / GOAL) * 100, 100);
  
  // Use ternary operator for status message (comparison operator >= )
  const status = steps >= 10000 ? "Goal Achieved" : "Keep Going";
  
  // Use ternary operator for additional message
  const message = steps >= 10000 
    ? "Congratulations! You've reached your daily goal!" 
    : `You need ${GOAL - steps} more steps to reach your goal.`;
  
  // Use ternary operator for CSS class
  const statusClass = steps >= 10000 ? "achieved" : "keep-going";
  
  // Display percentage
  document.getElementById('percentage').textContent = percentage.toFixed(0) + '%';
  document.getElementById('stepsCount').textContent = steps.toLocaleString() + ' steps';
  
  // Update CSS progress circle
  const circle = document.getElementById('progressCircle');
  const circumference = 2 * Math.PI * 80; // 2πr where r=80
  const offset = circumference - (percentage / 100) * circumference;
  circle.style.strokeDashoffset = offset;
  
  // Change circle color based on achievement
  circle.style.stroke = steps >= 10000 ? '#28a745' : '#ffc107';
  
  // Display status using ternary operator result
  const statusElement = document.getElementById('status');
  statusElement.textContent = status;
  statusElement.className = 'status ' + statusClass;
  
  // Display message
  document.getElementById('message').textContent = message;
  
  // Show result section
  document.getElementById('result').classList.remove('hidden');
  
  // Console output for verification
  console.log('=== Step Goal Tracker ===');
  console.log('Steps taken: ' + steps.toLocaleString());
  console.log('Goal: ' + GOAL.toLocaleString());
  console.log('Comparison: steps >= 10000 → ' + (steps >= 10000));
  console.log('Status (ternary): ' + status);
  console.log('Percentage: ' + percentage.toFixed(1) + '%');
  console.log('Message: ' + message);
  console.log('========================');
});

// Example calculations with ternary operators
console.log('=== Ternary Operator Examples ===');

console.log('\nExample 1: 8500 steps');
const ex1_steps = 8500;
const ex1_status = ex1_steps >= 10000 ? "Goal Achieved" : "Keep Going";
const ex1_remaining = ex1_steps >= 10000 ? 0 : 10000 - ex1_steps;
console.log('Status: ' + ex1_status);
console.log('Remaining: ' + ex1_remaining);

console.log('\nExample 2: 12000 steps');
const ex2_steps = 12000;
const ex2_status = ex2_steps >= 10000 ? "Goal Achieved" : "Keep Going";
const ex2_remaining = ex2_steps >= 10000 ? 0 : 10000 - ex2_steps;
console.log('Status: ' + ex2_status);
console.log('Remaining: ' + ex2_remaining);

console.log('\nExample 3: 10000 steps (exact goal)');
const ex3_steps = 10000;
const ex3_status = ex3_steps >= 10000 ? "Goal Achieved" : "Keep Going";
const ex3_remaining = ex3_steps >= 10000 ? 0 : 10000 - ex3_steps;
console.log('Status: ' + ex3_status);
console.log('Remaining: ' + ex3_remaining);

console.log('=================================');