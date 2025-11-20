/* BMI Calculator
   
   Formula: BMI = weight / (height * height)
   
   Categories (using comparison operators):
   - Underweight: BMI < 18.5
   - Normal: BMI >= 18.5 and BMI < 25
   - Overweight: BMI >= 25 and BMI < 30
   - Obese: BMI >= 30
*/

document.getElementById('bmiForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get input values
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);
  
  // Validate inputs
  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    alert('Please enter valid weight and height values.');
    return;
  }
  
  // Calculate BMI using arithmetic operators
  // BMI = weight / (height * height)
  const bmi = weight / (height * height);
  const bmiRounded = Math.round(bmi * 10) / 10; // Round to 1 decimal place
  
  // Determine category using comparison operators
  let category = '';
  let categoryClass = '';
  let message = '';
  let progressWidth = 0;
  
  if (bmi < 18.5) {
    // Underweight
    category = 'Underweight';
    categoryClass = 'underweight';
    message = 'You are underweight. Consider consulting a nutritionist for a healthy diet plan.';
    progressWidth = (bmi / 18.5) * 25; // Scale to 25% max for underweight
  } else if (bmi >= 18.5 && bmi < 25) {
    // Normal weight
    category = 'Normal Weight';
    categoryClass = 'normal';
    message = 'Great! You have a healthy weight. Keep maintaining your lifestyle.';
    progressWidth = 25 + ((bmi - 18.5) / (25 - 18.5)) * 25; // 25-50%
  } else if (bmi >= 25 && bmi < 30) {
    // Overweight
    category = 'Overweight';
    categoryClass = 'overweight';
    message = 'You are overweight. Consider regular exercise and a balanced diet.';
    progressWidth = 50 + ((bmi - 25) / (30 - 25)) * 25; // 50-75%
  } else {
    // Obese (bmi >= 30)
    category = 'Obese';
    categoryClass = 'obese';
    message = 'You are obese. We recommend consulting a healthcare professional.';
    progressWidth = Math.min(75 + ((bmi - 30) / 10) * 25, 100); // 75-100%
  }
  
  // Display BMI value
  document.getElementById('bmiValue').textContent = bmiRounded;
  
  // Update CSS progress bar
  const progressBar = document.getElementById('progressBar');
  progressBar.style.width = progressWidth + '%';
  
  // Display category
  const categoryElement = document.getElementById('category');
  categoryElement.textContent = category;
  categoryElement.className = 'category-result ' + categoryClass;
  
  // Display message
  document.getElementById('message').textContent = message;
  
  // Show result section
  document.getElementById('result').classList.remove('hidden');
  
  // Console output for verification
  console.log('=== BMI Calculation ===');
  console.log('Weight: ' + weight + ' kg');
  console.log('Height: ' + height + ' m');
  console.log('BMI Formula: weight / (height × height)');
  console.log('Calculation: ' + weight + ' / (' + height + ' × ' + height + ')');
  console.log('BMI Result: ' + bmiRounded);
  console.log('Category: ' + category);
  console.log('Message: ' + message);
  console.log('Progress Bar: ' + progressWidth.toFixed(1) + '%');
  console.log('=======================');
});

// Example calculations on page load
console.log('=== BMI Calculator Examples ===');

console.log('\nExample 1: Weight 70kg, Height 1.75m');
const ex1_bmi = 70 / (1.75 * 1.75);
console.log('BMI: ' + ex1_bmi.toFixed(1));
console.log('Category: ' + (ex1_bmi < 18.5 ? 'Underweight' : ex1_bmi < 25 ? 'Normal' : ex1_bmi < 30 ? 'Overweight' : 'Obese'));

console.log('\nExample 2: Weight 85kg, Height 1.70m');
const ex2_bmi = 85 / (1.70 * 1.70);
console.log('BMI: ' + ex2_bmi.toFixed(1));
console.log('Category: ' + (ex2_bmi < 18.5 ? 'Underweight' : ex2_bmi < 25 ? 'Normal' : ex2_bmi < 30 ? 'Overweight' : 'Obese'));

console.log('\nExample 3: Weight 55kg, Height 1.65m');
const ex3_bmi = 55 / (1.65 * 1.65);
console.log('BMI: ' + ex3_bmi.toFixed(1));
console.log('Category: ' + (ex3_bmi < 18.5 ? 'Underweight' : ex3_bmi < 25 ? 'Normal' : ex3_bmi < 30 ? 'Overweight' : 'Obese'));

console.log('===============================');