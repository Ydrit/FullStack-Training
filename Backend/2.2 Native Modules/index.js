// Import Node.js's built-in File System (fs) module
// This allows us to create, write, read, and modify files
const fs = require("fs");

// Create a new file called "message.txt"
// and write "Hello Node" inside it
fs.writeFile("message.txt", "Hello Node", (err) => {

  // Check if an error occurred while writing the file
  // If there is an error, stop the program and show the error
  if (err) throw err;

  // This message is displayed when the file was successfully saved
  console.log("The file has been saved!");

});

// Read the contents of "message.txt"
fs.readFile("message.txt", "utf8", (err, data) => {

  // Check if an error occurred while reading the file
  // If there is an error, stop the program and show the error
  if (err) throw err;

  // "data" contains the text stored inside the file
  // "utf8" tells Node.js to return the contents as normal text
  console.log(data);

});