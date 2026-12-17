import express from "express"; // Import Express to create the server
import bodyParser from "body-parser"; // Parse form data from POST requests
import axios from "axios"; // Make HTTP requests to external APIs

const app = express(); // Create the Express application
const port = 3000; // Port where the server listens

app.use(express.static("public")); // Serve static files (CSS, images, JS)
app.use(bodyParser.urlencoded({ extended: true })); // Parse HTML form data

// GET: Fetch a random activity from the API
app.get("/", async (req, res) => {
  try {
    const response = await axios.get(
      "https://bored-api.appbrewery.com/random"
    ); // Request a random activity

    const result = response.data; // Extract the API response data
    console.log(result); // Print the result in the terminal

    res.render("index.ejs", { data: result }); // Pass data to the EJS template
  } catch (error) {
    console.error("Failed to make request:", error.message); // Log the error

    res.render("index.ejs", {
      error: error.message, // Pass the error message to EJS
    });
  }
});

// POST: Filter activities based on user selections
app.post("/", async (req, res) => {
  try {
    console.log(req.body); // Display submitted form data

    const type = req.body.type; // Get the selected activity type
    const participants = req.body.participants; // Get the number of participants

    const response = await axios.get(
      `https://bored-api.appbrewery.com/filter?type=${type}&participants=${participants}`
    ); // Request activities matching the filters

    const result = response.data; // Extract matching activities
    console.log(result); // Display results in the terminal

    res.render("index.ejs", {
      data: result[Math.floor(Math.random() * result.length)],
    }); // Select one random activity and pass it to EJS
  } catch (error) {
    console.error("Failed to make request:", error.message); // Log the error

    res.render("index.ejs", {
      error: "No activities that match your criteria.", // Display a user-friendly error
    });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});