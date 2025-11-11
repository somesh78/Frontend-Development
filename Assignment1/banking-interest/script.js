/* Banking Interest Calculator
   Console-only program to compute compound interest with a bonus rate

   Rules:
   - Savings account: 4% annual
   - Fixed deposit: 6.5% annual
   - Deposits > 100000 receive extra 1% bonus

   Uses formula: total = amount * Math.pow((1 + rate/100), years)
*/

function calculateFinalBalance(accountType, amount, years) {
  // Input validation
  if (typeof amount !== 'number' || amount < 0 || typeof years !== 'number' || years < 0) {
    console.error('Invalid amount or years');
    return;
  }

  // Base rates
  let rate = 0;
  if (accountType === 'savings') rate = 4.0;
  else if (accountType === 'fixed') rate = 6.5;
  else {
    console.error('Unknown account type. Use "savings" or "fixed"');
    return;
  }

  // Bonus for large deposits
  if (amount > 100000) {
    rate += 1.0; // extra 1%
  }

  const total = amount * Math.pow((1 + rate / 100), years);
  console.log('--- Banking Interest ---');
  console.log('Account type:', accountType);
  console.log('Principal: ₹' + amount.toFixed(2));
  console.log('Annual rate: ' + rate.toFixed(2) + '%');
  console.log('Years:', years);
  console.log('Final balance: ₹' + total.toFixed(2));
  console.log('------------------------');
}

// Example cases
calculateFinalBalance('savings', 50000, 3);
calculateFinalBalance('fixed', 150000, 5); // should get bonus 1%
