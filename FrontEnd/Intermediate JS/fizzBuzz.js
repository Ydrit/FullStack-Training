// Using FOR LOOPS

// Declare an empty array to hold the final output values
var output = [];

function fizzBuzz() {
    // Loop through numbers from 1 to 100
    // 'n = 1': starts the counter at 1
    // 'n <= 100': keeps running as long as n is less than or equal to 100
    // 'n++': increases n by 1 after each cycle
    for (var n = 1; n <= 100; n++) {
        
        // Check if n is divisible by BOTH 3 AND 5 with no remainder (%)
        if (n % 3 === 0 && n % 5 === 0) {
            output.push("FizzBuzz"); // Add "FizzBuzz" to the output array
            
        // Check if n is divisible ONLY by 3
        } else if (n % 3 === 0) {
            output.push("Fizz"); // Add "Fizz" to the output array
            
        // Check if n is divisible ONLY by 5
        } else if (n % 5 === 0) {
            output.push("Buzz"); // Add "Buzz" to the output array
            
        // If n is not divisible by 3 or 5, keep the original number
        } else {
            output.push(n); // Add the number n to the output array
        }
    }
    
    // Print the fully populated array to the browser/node console
    console.log(output);
}

// Call the function to run the loop and populate the array
fizzBuzz();


//USING WHILE

// Declare an empty array to hold the final output values
var output = [];

function fizzBuzz() {

    // Start the counter at 1
    var n = 1;

    // Keep looping while n is less than or equal to 100
    while (n <= 100) {

        // Check if n is divisible by BOTH 3 AND 5
        if (n % 3 === 0 && n % 5 === 0) {
            output.push("FizzBuzz");

        // Check if n is divisible by 3
        } else if (n % 3 === 0) {
            output.push("Fizz");

        // Check if n is divisible by 5
        } else if (n % 5 === 0) {
            output.push("Buzz");

        // Otherwise, keep the original number
        } else {
            output.push(n);
        }

        // Increase n by 1
        n++;
    }

    // Print the final array
    console.log(output);
}

// Call the function
fizzBuzz();