function divide(a, b) {
  try {
    if (b === 0) {
      throw new Error("Custom Error: Cannot divide by zero!");
    }
    return a / b;
  } catch (error) {
    return error.message;
  }
}


console.log(divide(10, 2)); 
console.log(divide(10, 0)); 
