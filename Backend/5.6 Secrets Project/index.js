import express from "express";
import axios from "axios"; // Makes HTTP requests to external APIs

const app = express();
const port = 3000;

// Serves static files like CSS, images, and client-side JavaScript from "public"
app.use(express.static("public"));

// Home route: requests a random secret from the API
app.get("/", async (req, res) => {
  try {
    // Waits for the API to return a random secret
    const result = await axios.get("https://secrets-api.appbrewery.com/random");

    // Passes API data to the EJS template for rendering
    res.render("index.ejs", {
      secret: result.data.secret,   // The secret message
      user: result.data.username,   // The username of the author
    });
  } catch (error) {
    // Logs the API error if the request fails
    console.log(error.response?.data ?? error.message);
    res.status(500).send("Failed to retrieve a secret.");
  }
});

// Starts the server on port 3000
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});