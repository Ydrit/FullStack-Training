import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

// Initialize Express application and set the port number
const app = express();
const port = 3000;

// Configure the PostgreSQL database client
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "permalist", // Connected to the 'permalist' database
  password: "X",
  port: 5432,
});
db.connect(); // Establish connection to PostgreSQL

// Middleware setup
app.use(bodyParser.urlencoded({ extended: true })); // Parses form data from POST requests (req.body)
app.use(express.static("public")); // Serves static assets (CSS, images, client-side JS) from the 'public' folder

// Initial fallback array (Note: this gets replaced immediately by data fetched from the database)
let items = [
  { id: 1, title: "Buy milk" },
  { id: 2, title: "Finish homework" },
];

// ==========================================
// 1. READ OPERATION (GET Route)
// ==========================================
// Fetches all list items from the database and renders the main page
app.get("/", async (req, res) => {
  try {
    // Query database for all items, sorted in ascending order by their ID
    const result = await db.query("SELECT * FROM items ORDER BY id ASC");
    items = result.rows; // Overwrite local items array with fresh database rows

    // Render the EJS template, passing the title and items list
    res.render("index.ejs", {
      listTitle: "Today",
      listItems: items,
    });
  } catch (err) {
    console.log(err); // Log any database fetch errors
  }
});

// ==========================================
// 2. CREATE OPERATION (POST Route)
// ==========================================
// Handles adding a new list item
app.post("/add", async (req, res) => {
  const item = req.body.newItem; // Text value input from the form
  
  try {
    // Use parameterized query ($1) to safely insert the new item title into the database
    await db.query("INSERT INTO items (title) VALUES ($1)", [item]);
    res.redirect("/"); // Refresh page by redirecting back to home
  } catch (err) {
    console.log(err);
  }
});

// ==========================================
// 3. UPDATE OPERATION (POST Route)
// ==========================================
// Handles editing an existing list item's title
app.post("/edit", async (req, res) => {
  const item = req.body.updatedItemTitle; // The new updated text
  const id = req.body.updatedItemId; // The ID of the item being updated

  try {
    // Update the title in the database where the row ID matches
    await db.query("UPDATE items SET title = ($1) WHERE id = $2", [item, id]);
    res.redirect("/"); // Refresh page
  } catch (err) {
    console.log(err);
  }
});

// ==========================================
// 4. DELETE OPERATION (POST Route)
// ==========================================
// Handles deleting a list item
app.post("/delete", async (req, res) => {
  const id = req.body.deleteItemId; // The ID of the item to delete
  
  try {
    // Delete the row from the database where the ID matches
    await db.query("DELETE FROM items WHERE id = $1", [id]);
    res.redirect("/"); // Refresh page
  } catch (err) {
    console.log(err);
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});