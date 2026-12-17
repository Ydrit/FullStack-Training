import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

// Initialize Express application and set port
const app = express();
const port = 3000;

// Set up the PostgreSQL database client configuration
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "world", // Make sure this matches your active database containing the tables!
  password: "X",
  port: 5432,
});
db.connect(); // Connect to the PostgreSQL database

// Middleware setup
app.use(bodyParser.urlencoded({ extended: true })); // Parses incoming form data from POST requests
app.use(express.static("public")); // Serves static files (CSS, images) from the 'public' folder

// Global variables to track the active user and cache user list data
let currentUserId = 1;
let users = [
  { id: 1, name: "Angela", color: "teal" },
  { id: 2, name: "Jack", color: "powderblue" },
];

/**
 * Helper function to fetch country codes of countries visited by the current user.
 */
async function checkVisisted() {
  const result = await db.query(
    "SELECT country_code FROM visited_countries JOIN users ON users.id = user_id WHERE user_id = $1; ",
    [currentUserId]
  );
  let countries = [];
  result.rows.forEach((country) => {
    countries.push(country.country_code);
  });
  return countries;
}

/**
 * Helper function to fetch all users from the database and find the current user object.
 */
async function getCurrentUser() {
  const result = await db.query("SELECT * FROM users");
  users = result.rows; // Update global users list with data from database
  return users.find((user) => user.id == currentUserId);
}

// GET Route: Renders the home page with visited countries, user tabs, and theme color
app.get("/", async (req, res) => {
  const countries = await checkVisisted();
  const currentUser = await getCurrentUser();
  res.render("index.ejs", {
    countries: countries,
    total: countries.length,
    users: users,
    color: currentUser.color,
  });
});

// POST Route: Handles adding a new visited country for the current user
app.post("/add", async (req, res) => {
  const input = req.body["country"]; // Country name entered in the form
  const currentUser = await getCurrentUser();

  try {
    // 1. Look up the country code based on the user's text input
    const result = await db.query(
      "SELECT country_code FROM countries WHERE LOWER(country_name) LIKE '%' || $1 || '%';",
      [input.toLowerCase()]
    );

    const data = result.rows[0];
    const countryCode = data.country_code;
    
    try {
      // 2. Insert the country code and current user ID into the visited_countries table
      await db.query(
        "INSERT INTO visited_countries (country_code, user_id) VALUES ($1, $2)",
        [countryCode, currentUserId]
      );
      res.redirect("/");
    } catch (err) {
      console.log(err); // Handles errors (e.g., country already added)
    }
  } catch (err) {
    console.log(err); // Handles errors if the country name isn't found
  }
});

// POST Route: Handles switching users or triggering the "Add Family Member" page
app.post("/user", async (req, res) => {
  if (req.body.add === "new") {
    res.render("new.ejs"); // Renders the form to add a new user
  } else {
    currentUserId = req.body.user; // Update active user ID to the selected user
    res.redirect("/");
  }
});

// POST Route: Handles saving a newly created user to the database
app.post("/new", async (req, res) => {
  const name = req.body.name;
  const color = req.body.color;

  // Insert new user into database and return the newly created row
  const result = await db.query(
    "INSERT INTO users (name, color) VALUES($1, $2) RETURNING *;",
    [name, color]
  );

  const id = result.rows[0].id;
  currentUserId = id; // Automatically switch to the new user

  res.redirect("/");
});

// Start the Express server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});