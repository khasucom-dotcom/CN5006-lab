const prompt = require('prompt-sync')();

// ask the user for two numbers
const num1 = parseFloat(prompt("Enter the first number: "));
const num2 = parseFloat(prompt("Enter the second number: "));

// do the four calculations
const sum = num1 + num2;
const difference = num1 - num2;
const product = num1 * num2;
const quotient = num1 / num2;

// show the results
console.log("Sum: " + sum);
console.log("Difference: " + difference);
console.log("Product: " + product);
if (num2 === 0) {
  console.log("Quotient: Cannot divide by zero");
} else {
  console.log("Quotient: " + quotient);
}