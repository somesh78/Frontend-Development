/* Grocery Bill Calculator
   
   Requirements:
   - User enters price and quantity
   - Calculate total using arithmetic operators
   - Apply 10% discount if total > 1000 (comparison operator)
   - Display final amount on screen
*/

document.getElementById('billForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get input values
  const price = parseFloat(document.getElementById('price').value);
  const quantity = parseInt(document.getElementById('quantity').value);
  
  // Validate inputs
  if (isNaN(price) || isNaN(quantity) || price < 0 || quantity < 1) {
    alert('Please enter valid price and quantity values.');
    return;
  }
  
  // Calculate subtotal using arithmetic operator (multiplication)
  const subtotal = price * quantity;
  
  // Initialize discount and final amount
  let discount = 0;
  let finalAmount = subtotal;
  
  // Apply 10% discount if total > 1000 (comparison operator)
  if (subtotal > 1000) {
    discount = subtotal * 0.10; // 10% discount calculation
    finalAmount = subtotal - discount; // arithmetic operator (subtraction)
  }
  
  // Display results on screen
  document.getElementById('subtotal').textContent = subtotal.toFixed(2);
  document.getElementById('finalAmount').textContent = finalAmount.toFixed(2);
  
  // Show/hide discount line based on whether discount was applied
  const discountLine = document.getElementById('discountLine');
  if (discount > 0) {
    document.getElementById('discount').textContent = discount.toFixed(2);
    discountLine.classList.remove('hidden');
  } else {
    discountLine.classList.add('hidden');
  }
  
  // Show result section
  document.getElementById('result').classList.remove('hidden');
  
  // Console output for verification
  console.log('--- Grocery Bill Calculation ---');
  console.log('Price per item: ₹' + price.toFixed(2));
  console.log('Quantity: ' + quantity);
  console.log('Subtotal: ₹' + subtotal.toFixed(2));
  console.log('Discount applied: ' + (discount > 0 ? 'Yes (10%)' : 'No'));
  if (discount > 0) {
    console.log('Discount amount: ₹' + discount.toFixed(2));
  }
  console.log('Final amount: ₹' + finalAmount.toFixed(2));
  console.log('--------------------------------');
});

// Example calculation on page load (for console verification)
console.log('=== Example Calculations ===');
console.log('\nExample 1: Price ₹50, Quantity 15');
const ex1_subtotal = 50 * 15;
const ex1_discount = ex1_subtotal > 1000 ? ex1_subtotal * 0.10 : 0;
const ex1_final = ex1_subtotal - ex1_discount;
console.log('Subtotal: ₹' + ex1_subtotal);
console.log('Discount: ₹' + ex1_discount + (ex1_discount > 0 ? ' (Applied)' : ' (Not applied)'));
console.log('Final: ₹' + ex1_final);

console.log('\nExample 2: Price ₹100, Quantity 8');
const ex2_subtotal = 100 * 8;
const ex2_discount = ex2_subtotal > 1000 ? ex2_subtotal * 0.10 : 0;
const ex2_final = ex2_subtotal - ex2_discount;
console.log('Subtotal: ₹' + ex2_subtotal);
console.log('Discount: ₹' + ex2_discount + (ex2_discount > 0 ? ' (Applied)' : ' (Not applied)'));
console.log('Final: ₹' + ex2_final);
console.log('===========================');