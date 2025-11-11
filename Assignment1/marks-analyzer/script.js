/* Marks Analyzer
   - Accepts an array of five marks (0-100)
   - Calculates average and percentage
   - Determines grade based on average
   - If student fails in two or more subjects (marks < 40), print 'Repeat Year', even if average >= 40
*/

function analyzeMarks(marksArray) {
  if (!Array.isArray(marksArray) || marksArray.length !== 5) {
    console.error('Provide an array of five marks');
    return;
  }

  // Validate each mark
  for (let m of marksArray) {
    if (typeof m !== 'number' || m < 0 || m > 100) {
      console.error('Invalid mark:', m);
      return;
    }
  }

  const total = marksArray.reduce((sum, v) => sum + v, 0);
  const average = total / marksArray.length;
  const percentage = (total / (marksArray.length * 100)) * 100;

  // Count fails
  const fails = marksArray.filter(m => m < 40).length;

  // Grade determination
  let grade;
  if (average >= 90) grade = 'A+';
  else if (average >= 75) grade = 'A';
  else if (average >= 60) grade = 'B';
  else if (average >= 40) grade = 'C';
  else grade = 'Fail';

  console.log('--- Marks Analysis ---');
  console.log('Marks:', marksArray.join(', '));
  console.log('Total:', total);
  console.log('Average:', average.toFixed(2));
  console.log('Percentage:', percentage.toFixed(2) + '%');
  console.log('Grade:', grade);
  if (fails >= 2) console.log('Status: Repeat Year (failed in ' + fails + ' subjects)');
  else console.log('Status:', (grade === 'Fail' ? 'Fail' : 'Pass'));
  console.log('-----------------------');
}

// Examples
analyzeMarks([95, 88, 76, 91, 89]); // strong performance
analyzeMarks([45, 38, 52, 39, 60]); // multiple fails -> Repeat Year
