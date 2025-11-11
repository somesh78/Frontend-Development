/* Employee Bonus Distribution
   Rules:
   - Rating 5 -> 20% bonus
   - Rating 4 -> 15%
   - Rating 3 -> 10%
   - Rating <3 -> 0%
   - If experience > 5 years, add extra 5%
   - If base salary > 100000, cap total bonus at 25000
*/

function computeBonus(baseSalary, rating, experienceYears) {
  if (typeof baseSalary !== 'number' || baseSalary < 0) { console.error('Invalid salary'); return; }

  let bonusRate = 0;
  if (rating === 5) bonusRate = 20;
  else if (rating === 4) bonusRate = 15;
  else if (rating === 3) bonusRate = 10;
  else bonusRate = 0;

  if (experienceYears > 5) bonusRate += 5; // extra percent

  let calculatedBonus = (bonusRate / 100) * baseSalary;
  const cap = 25000;
  const cappedBonus = Math.min(calculatedBonus, cap);

  const totalSalary = baseSalary + cappedBonus;

  console.log('--- Bonus Calculation ---');
  console.log('Base salary: ₹' + baseSalary.toFixed(2));
  console.log('Rating:', rating);
  console.log('Experience (years):', experienceYears);
  console.log('Calculated bonus (before cap): ₹' + calculatedBonus.toFixed(2));
  if (calculatedBonus > cap) console.log('Capped bonus applied: ₹' + cappedBonus.toFixed(2));
  else console.log('Final bonus: ₹' + cappedBonus.toFixed(2));
  console.log('Total salary after bonus: ₹' + totalSalary.toFixed(2));
  console.log('-------------------------');
}

// Examples
computeBonus(90000, 4, 6); // experience adds 5%
computeBonus(150000, 5, 7); // large salary, cap will apply
computeBonus(50000, 2, 3); // no bonus
