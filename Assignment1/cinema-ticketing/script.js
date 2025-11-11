/* Cinema Ticketing System
   - Morning: ₹120
   - Evening: ₹180
   - Students: 10% off
   - Seniors (age > 60): 20% off
   - If >3 tickets booked, add flat ₹50 service fee

   Function computeTicketPrice(showTime, numTickets, isStudent, age)
   prints base price, discounted total, and final amount.
*/

function computeTicketPrice(showTime, numTickets, isStudent, age) {
  // Validate
  if (numTickets <= 0) { console.error('numTickets should be >= 1'); return; }

  // Base price per ticket
  const pricePer = (showTime === 'morning') ? 120 : 180;
  const basePrice = pricePer * numTickets;

  // Discount
  let discountRate = 0;
  if (isStudent) discountRate = 10;
  else if (age > 60) discountRate = 20;

  const discountedTotal = basePrice * (1 - discountRate / 100);

  // Service fee if more than 3 tickets
  const serviceFee = (numTickets > 3) ? 50 : 0;
  const finalAmount = discountedTotal + serviceFee;

  console.log('--- Cinema Ticketing ---');
  console.log('Show:', showTime);
  console.log('Tickets:', numTickets);
  console.log('Price per ticket: ₹' + pricePer);
  console.log('Base price: ₹' + basePrice.toFixed(2));
  console.log('Discount rate: ' + discountRate + '%');
  console.log('Discounted total: ₹' + discountedTotal.toFixed(2));
  console.log('Service fee: ₹' + serviceFee.toFixed(2));
  console.log('Final amount: ₹' + finalAmount.toFixed(2));
  console.log('------------------------');
}

// Example runs
computeTicketPrice('morning', 2, true, 20); // students
computeTicketPrice('evening', 5, false, 30); // bulk with service fee
computeTicketPrice('evening', 1, false, 65); // senior
