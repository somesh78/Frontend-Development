/* Coupon generator
   - Generates a random integer between 1 and 100 (inclusive)
   - Logs a message based on the number:
     - 1-20: "Small Saver"
     - 21-50: "Regular Coupon"
     - 51-80: "Super Coupon"
     - 81-100: "Lucky Winner"
   - Also checks if the number is prime and logs that information
   - Displays the number and message in the page, and the detailed info in the console
*/

function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0) return false;
  const limit = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function generateCoupon() {
  const num = Math.floor(Math.random() * 100) + 1;
  let label = '';
  if (num <= 20) label = 'Small Saver';
  else if (num <= 50) label = 'Regular Coupon';
  else if (num <= 80) label = 'Super Coupon';
  else label = 'Lucky Winner';

  const prime = isPrime(num);

  const output = document.getElementById('output');
  output.textContent = `Coupon: ${num} — ${label}`;

  console.log('Generated coupon number:', num);
  console.log('Category:', label);
  console.log('Is prime:', prime);

  if (prime) console.log('Nice! You got a prime-numbered coupon.');
}

// Wire button
const btn = document.getElementById('generate');
btn.addEventListener('click', generateCoupon);

// Auto-generate once when script loads for quick demo in console
generateCoupon();
