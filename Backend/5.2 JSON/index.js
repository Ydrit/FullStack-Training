import express from "express"; // Import Express to create the server
import bodyParser from "body-parser"; // Read form data sent in POST requests

const app = express(); // Create the Express application
const port = 3000; // Port where the server listens

const recipeJSON = "..."; // JSON string containing all recipe data

app.use(express.static("public")); // Serve static files (CSS, images, JS)
app.use(bodyParser.urlencoded({ extended: true })); // Parse HTML form data

let data; // Store the selected recipe

// GET: Display the homepage
app.get("/", (req, res) => {
  res.render("index.ejs", { recipe: data }); // Send recipe data to the EJS template
});

// POST: Handle recipe selection from the form
app.post("/recipe", (req, res) => {
  switch (req.body.choice) { // Check which recipe the user selected
    case "chicken":
      data = JSON.parse(recipeJSON)[0]; // Select chicken recipe
      break;
    case "beef":
      data = JSON.parse(recipeJSON)[1]; // Select beef recipe
      break;
    case "fish":
      data = JSON.parse(recipeJSON)[2]; // Select fish recipe
      break;
    default:
      break; // Do nothing if no matching choice
  }

  res.redirect("/"); // Return to the homepage
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});