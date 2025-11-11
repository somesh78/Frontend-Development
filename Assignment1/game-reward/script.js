/* Game Reward System
   Rules:
   - coins = (level * 50) + (performanceScore * 10)
   - If missionsCompleted === true, double the coins
   - If coins > 1000 -> rank = 'Elite' else 'Regular'

   The function computeRewards prints all intermediate values.
*/

function computeRewards(level, performanceScore, missionsCompleted) {
  // Validate inputs
  if (typeof level !== 'number' || level < 0 || typeof performanceScore !== 'number' || performanceScore < 0) {
    console.error('Invalid inputs');
    return;
  }

  let coins = (level * 50) + (performanceScore * 10);
  console.log('Base coins (before mission bonus):', coins);

  if (missionsCompleted === true) {
    coins = coins * 2;
    console.log('Missions completed: Yes -> coins doubled');
  } else {
    console.log('Missions completed: No');
  }

  const rank = (coins > 1000) ? 'Elite' : 'Regular';

  console.log('Final coins:', coins);
  console.log('Assigned rank:', rank);
  console.log('--------------------');
}

// Examples
computeRewards(8, 15, false); // moderate player
computeRewards(10, 60, true); // high performance, missions completed -> likely Elite
