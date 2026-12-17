
import express from "express"; // Imports Express to create a web server

const app = express(); // Creates the Express application
const port = 3000; // Sets the port where the server will run

app.use(express.static("public")); // Serves static files from the public folder

// Displays the home page
app.get("/", (req, res) => {
  res.render("index.ejs"); // Renders the index.ejs template
});

// Displays the About page
app.get("/about", (req, res) => {
  res.render("about.ejs"); // Renders the about.ejs template
});

// Displays the Contact page
app.get("/contact", (req, res) => {
  res.render("contact.ejs"); // Renders the contact.ejs template
});

// Starts the server and listens for incoming requests
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
