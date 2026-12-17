import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

// Initialize PostgreSQL database connection client
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "world",
  password: "X",
  port: 5432,
});
db.connect(); // Connect to the database

// Middleware setup
app.use(bodyParser.urlencoded({ extended: true })); // Parse incoming form data
app.use(express.static("public")); // Serve static files (CSS, images) from 'public' folder

// Helper function to fetch all visited country codes from the database
async function checkVisisted() {
  const result = await db.query("SELECT country_code FROM visited_countries");
  let countries = [];
  result.rows.forEach((country) => {
    countries.push(country.country_code);
  });
  return countries;
}

// GET home page route
app.get("/", async (req, res) => {
  const countries = await checkVisisted();
  // Render EJS template with list of countries and total count
  res.render("index.ejs", { countries: countries, total: countries.length });
});

// POST route to insert a new visited country
app.post("/add", async (req, res) => {
  const input = req.body["country"];

  try {
    // Step 1: Search for the country code matching the user's input (case-insensitive)
    const result = await db.query(
      "SELECT country_code FROM countries WHERE LOWER(country_name) LIKE '%' || $1 || '%';",
      [input.toLowerCase()]
    );

    const data = result.rows[0];
    const countryCode = data.country_code;

    try {
      // Step 2: Attempt to insert the country code into visited_countries
      await db.query(
        "INSERT INTO visited_countries (country_code) VALUES ($1)",
        [countryCode]
      );
      res.redirect("/"); // Redirect back to home page on success
    } catch (err) {
      // Catch duplicate entry errors
      console.log(err);
      const countries = await checkVisisted();
      res.render("index.ejs", {
        countries: countries,
        total: countries.length,
        error: "Country has already been added, try again.",
      });
    }
  } catch (err) {
    // Catch errors if the country name doesn't exist in the database
    console.log(err);
    const countries = await checkVisisted();
    res.render("index.ejs", {
      countries: countries,
      total: countries.length,
      error: "Country name does not exist, try again.",
    });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});