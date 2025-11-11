/* Restaurant Billing with Tips
   Rules:
   - Base food cost entered by user
   - GST = 5% of base cost
   - Service tax = 10% if dining in, else 0
   - If total bill > 2000, recommended tip = 8%

   The function calculateBill(baseCost, diningIn) prints detailed summary and final total.
*/

function calculateBill(baseCost, diningIn) {
  if (typeof baseCost !== 'number' || baseCost < 0) { console.error('Invalid base cost'); return; }

  const gst = baseCost * 0.05;
  const serviceTax = diningIn ? baseCost * 0.10 : 0;

  let subtotal = baseCost + gst + serviceTax;
  let recommendedTip = 0;
  if (subtotal > 2000) recommendedTip = subtotal * 0.08; // suggested

  const finalTotal = subtotal + recommendedTip;

  console.log('--- Bill Summary ---');
  console.log('Base amount: ₹' + baseCost.toFixed(2));
  console.log('GST (5%): ₹' + gst.toFixed(2));
  console.log('Service tax (' + (diningIn ? '10%' : '0%') + '): ₹' + serviceTax.toFixed(2));
  console.log('Subtotal: ₹' + subtotal.toFixed(2));
  console.log('Recommended tip: ₹' + recommendedTip.toFixed(2));
  console.log('Final total: ₹' + finalTotal.toFixed(2));
  console.log('---------------------');
}

// Examples
calculateBill(1500, true); // dining in, may not exceed threshold
calculateBill(2200, true); // large bill -> recommended tip
calculateBill(500, false); // takeaway, no service tax
