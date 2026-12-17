// Start with 99 bottles
var numberOfBottles = 99;

// Keep repeating while there are 0 or more bottles
while (numberOfBottles >= 0) {

    // Create the word "bottle" for the sentence
    var bottleWord = "bottle";

    // If there is exactly 1 bottle, use the singular form
    if (numberOfBottles === 1) {
        bottleWord = "bottles";
    }

    // Print the first line of the song
    console.log(numberOfBottles + " " + bottleWord + " of beer on the wall");

    // Print the second line of the song
    console.log(numberOfBottles + " " + bottleWord + " of beer,");

    // Print the action that happens in the song
    console.log("Take one down, pass it around,");

    // Decrease the number of bottles by 1
    // This is important because it moves the while loop toward its stopping condition
    numberOfBottles--;

    // Print the updated number of bottles
    console.log(numberOfBottles + " " + bottleWord + " of beer on the wall.");
}