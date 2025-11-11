/* E-Commerce Delivery Estimator
   Console-based logic only. No DOM manipulation.

   Rules recap:
   - If order < 500, delivery fee = 50 (unless premium member)
   - Premium members waive delivery fee
   - Delivery time: 3 days normally; if address is 'remote', +2 days

   The script defines a function `estimateDelivery` that accepts
   (orderAmount, isPremium, isRemote) and logs the total cost and estimated time.
*/

function estimateDelivery(orderAmount, isPremium, isRemote) {
  // Validate inputs (basic)
  if (typeof orderAmount !== 'number' || orderAmount < 0) {
    console.error('Invalid orderAmount');
    return;
  }

  // Base delivery fee logic
  let deliveryFee = 0;
  if (!isPremium) {
    if (orderAmount < 500) {
      deliveryFee = 50; // add flat fee for small orders
    }
  }

  const totalCost = orderAmount + deliveryFee;

  // Delivery time calculation
  let deliveryDays = 3; // default
  if (isRemote) deliveryDays += 2; // remote adds 2 days

  // Output neatly
  console.log('--- Delivery Estimate ---');
  console.log('Order amount: ₹' + orderAmount.toFixed(2));
  console.log('Premium member: ' + (isPremium ? 'Yes' : 'No'));
  console.log('Remote address: ' + (isRemote ? 'Yes' : 'No'));
  console.log('Delivery fee: ₹' + deliveryFee.toFixed(2));
  console.log('Total cost: ₹' + totalCost.toFixed(2));
  console.log('Estimated delivery time: ' + deliveryDays + ' days');
  console.log('-------------------------');
}

// Example runs (change values to test other scenarios)
estimateDelivery(450, false, false); // small order, non-premium, not remote
estimateDelivery(600, false, true);  // big order, non-premium, remote
estimateDelivery(300, true, false);  // small order but premium member
