function add(num1, num2) {
    return num1 + num2; // Adds the two numbers
}

function subtract(num1, num2) {
    return num1 - num2; // Subtracts num2 from num1
}

function multiply(num1, num2) {
    return num1 * num2; // Multiplies the two numbers
}

function divide(num1, num2) {
    return num1 / num2; // Divides num1 by num2
}

function calculator(num1, num2, operator) {
    return operator(num1, num2); // Calls the operator function with the two numbers
}