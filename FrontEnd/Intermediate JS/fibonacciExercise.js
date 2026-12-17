function fibonacciGenerator(n) {

    var output = [];

    // If we only want 1 item, return [0]
    if (n === 1) {
        output.push(0);
    }

    // If we want 2 or more items, start with 0 and 1
    else if (n >= 2) {
        output.push(0);
        output.push(1);

        // Generate the remaining Fibonacci numbers
        for (var i = 2; i < n; i++) {

            // Add the previous two numbers
            var nextNumber = output[i - 1] + output[i - 2];

            // Add the result to the array
            output.push(nextNumber);
        }
    }

    // Return the final array
    return output;
}