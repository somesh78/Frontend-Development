/* Library Fine Calculator
   Rules:
   - For each delayed book, fines depend on days delayed:
     1-5 days: ₹10/day
     6-10 days: ₹20/day
     11+ days: ₹50/day
   - If user has more than 3 delayed returns, +₹200 penalty

   The function calculateFines accepts an array of daysLate for each book and prints a detailed summary.
*/

function calculateFines(daysLateArray) {
  if (!Array.isArray(daysLateArray)) { console.error('Provide an array of days late'); return; }

  let totalFine = 0;
  let details = [];

  for (let i = 0; i < daysLateArray.length; i++) {
    const days = daysLateArray[i];
    if (typeof days !== 'number' || days < 0) { console.error('Invalid days for book', i+1); return; }

    let fine = 0;
    if (days >= 1 && days <= 5) fine = days * 10;
    else if (days >= 6 && days <= 10) fine = days * 20;
    else if (days >= 11) fine = days * 50;
    else fine = 0;

    details.push({book: i+1, daysLate: days, fine});
    totalFine += fine;
  }

  // Extra penalty
  const extraPenalty = (daysLateArray.length > 3) ? 200 : 0;
  const grandTotal = totalFine + extraPenalty;

  console.log('--- Library Fine Summary ---');
  details.forEach(d => console.log('Book', d.book + ':', d.daysLate + ' days late -> Fine ₹' + d.fine));
  console.log('Subtotal fines: ₹' + totalFine);
  if (extraPenalty > 0) console.log('Additional penalty for >3 delayed returns: ₹' + extraPenalty);
  console.log('Grand total fine: ₹' + grandTotal);
  console.log('-----------------------------');
}

// Example
calculateFines([2, 7, 0, 12]); // 4 books (one on-time), triggers extra penalty
calculateFines([3,4]); // 2 books, no extra penalty
