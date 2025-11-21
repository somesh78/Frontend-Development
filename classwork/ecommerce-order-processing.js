function processOrder(productPrice, quantity, deliveryDayNumber) {
  try {
    console.log('Input:', productPrice, quantity, deliveryDayNumber);
    
    var price = Number(productPrice);
    var qty = Number(quantity);
    var dayNumber = Number(deliveryDayNumber);
    
    console.log('Converted:', price, qty, dayNumber);
    
    if (isNaN(price) || isNaN(qty)) {
      throw new Error('Invalid input: Price and quantity must be valid numbers!');
    }
    
    if (price <= 0) {
      throw new Error('Invalid price: Price must be greater than 0!');
    }
    
    if (qty <= 0 || !Number.isInteger(qty)) {
      throw new Error('Invalid quantity: Quantity must be a positive integer!');
    }
    
    if (isNaN(dayNumber) || dayNumber < 1 || dayNumber > 7) {
      throw new Error('Invalid delivery day: Must be a number between 1 and 7!');
    }
    
    var dayName;
    switch (dayNumber) {
      case 1:
        dayName = "Monday";
        break;
      case 2:
        dayName = "Tuesday";
        break;
      case 3:
        dayName = "Wednesday";
        break;
      case 4:
        dayName = "Thursday";
        break;
      case 5:
        dayName = "Friday";
        break;
      case 6:
        dayName = "Saturday";
        break;
      case 7:
        dayName = "Sunday";
        break;
      default:
        dayName = "Unknown";
    }
    
    console.log('Day:', dayName);
    
    var totalPrice = 0;
    for (var i = 1; i <= qty; i++) {
      totalPrice += price;
    }
    
    console.log('Subtotal:', totalPrice);
        
    var discountPercent = 0;
    var discountAmount = 0;
    
    if (totalPrice >= 2000) {
      discountPercent = 15;
    } else if (totalPrice >= 1000 && totalPrice < 2000) {
      discountPercent = 10;
    } else {
      discountPercent = 0;
    }
    
    if (discountPercent > 0) {
      discountAmount = (totalPrice * discountPercent) / 100;
    }
    
    console.log('Discount:', discountPercent + '%', discountAmount);
    
    var finalAmount = totalPrice - discountAmount;
    
    console.log('Price:', price);
    console.log('Quantity:', qty);
    console.log('Subtotal:', totalPrice);
    console.log('Discount:', discountAmount);
    console.log('Final Amount:', finalAmount);
    console.log('Delivery Day:', dayName);
    
    return {
      price: price,
      quantity: qty,
      subtotal: totalPrice,
      discount: discountAmount,
      finalAmount: finalAmount,
      deliveryDay: dayName
    };
    
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

console.log('Test 1:');
processOrder(500, 5, 3);

console.log('\nTest 2:');
processOrder(300, 4, 1);

console.log('\nTest 3:');
processOrder(150, 5, 7);

console.log('\nTest 4:');
processOrder("250", "3", "5");

console.log('\nTest 5:');
processOrder(400, 5, 6);

console.log('\nTest 6:');
processOrder(200, 5, 4);
