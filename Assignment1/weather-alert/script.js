/* Weather Alert System
   Rules:
   - If temperature > 35 and humidity > 70% -> Cancel: Heat Alert
   - If temperature < 10 OR windSpeed > 40 -> Cancel: Cold/Windy Alert
   - Otherwise: Event Approved

   Additionally show message based on temperature:
   - <20 -> Wear Jacket
   - 20-30 -> Comfortable
   - >30 -> Stay Hydrated
*/

function weatherCheck(temperatureC, humidityPercent, windSpeedKmh) {
  console.log('--- Weather Check ---');
  console.log('Temperature:', temperatureC + '°C', '| Humidity:', humidityPercent + '%', '| Wind:', windSpeedKmh + ' km/h');

  if (temperatureC > 35 && humidityPercent > 70) {
    console.log('Cancel: Heat Alert.');
  } else if (temperatureC < 10 || windSpeedKmh > 40) {
    console.log('Cancel: Cold/Windy Alert.');
  } else {
    console.log('Event Approved.');
  }

  // Temperature-based advisory
  if (temperatureC < 20) console.log('Advisory: Wear Jacket');
  else if (temperatureC <= 30) console.log('Advisory: Comfortable');
  else console.log('Advisory: Stay Hydrated');

  console.log('---------------------');
}

// Example runs
weatherCheck(36, 75, 10); // Heat alert
weatherCheck(8, 50, 12);  // Cold alert
weatherCheck(25, 45, 10); // Approved, Comfortable
