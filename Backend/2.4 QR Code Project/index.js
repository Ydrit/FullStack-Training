/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

// Import Inquirer to create interactive questions in the terminal
import inquirer from "inquirer";

// Import qr-image to generate a QR code from a URL
import qr from "qr-image";

// Import Node.js File System module
// Used here to create and save files
import fs from "fs";

// Ask the user a question in the terminal
inquirer
  .prompt([
    {
      // Message displayed to the user
      message: "Type in your URL: ",

      // The name used to access the user's answer later
      name: "URL",
    },
  ])

  // Runs after the user answers the question
  .then((answers) => {

    // Get the URL entered by the user
    // answers.URL refers to the "name" we gave the question above
    const url = answers.URL;

    // Generate a QR code using the URL
    var qr_svg = qr.image(url);

    // Save the generated QR code as an image file
    // "pipe()" sends the QR code data into the file
    qr_svg.pipe(fs.createWriteStream("qr_img.png"));

    // Create a text file containing the URL
    fs.writeFile("URL.txt", url, (err) => {

      // Check if there was an error while creating the file
      // If there is an error, stop the program and show the error
      if (err) throw err;

      // Message displayed when the URL file was successfully saved
      console.log("The file has been saved!");
    });
  })

  // Runs if something goes wrong with the prompt
  .catch((error) => {

    // This error means the terminal environment
    // does not support displaying the Inquirer prompt
    if (error.isTtyError) {

      // Prompt couldn't be rendered in the current environment

    } else {

      // Something else went wrong
      // This could be another type of error
    }
  });