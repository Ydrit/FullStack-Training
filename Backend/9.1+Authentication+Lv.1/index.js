import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

// PostgreSQL connection settings
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "secrets",
  password: "X",
  port: 5432,
});
db.connect();

// Parse form data from POST requests (available in req.body)
app.use(bodyParser.urlencoded({ extended: true }));
// Serve static files (CSS, images, etc.) from the "public" folder
app.use(express.static("public"));

// Home page
app.get("/", (req, res) => {
  res.render("home.ejs");
});

// Login page
app.get("/login", (req, res) => {
  res.render("login.ejs");
});

// Registration page
app.get("/register", (req, res) => {
  res.render("register.ejs");
});

// Handle new user registration
app.post("/register", async (req, res) => {
  // Form fields come from the inputs named "username" and "password"
  const email = req.body.username;
  const password = req.body.password;

  try {
    // Check if the email is already registered ($1 placeholder prevents SQL injection)
    const checkResult = await db.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (checkResult.rows.length > 0) {
      res.send("Email already exists. Try logging in.");
    } else {
      // Save the new user, then show the secrets page
      const result = await db.query(
        "INSERT INTO users (email, password) VALUES ($1, $2)",
        [email, password]
      );
      console.log(result);
      res.render("secrets.ejs");
    }
  } catch (err) {
    console.log(err);
  }
});

// Handle user login
app.post("/login", async (req, res) => {
  const email = req.body.username;
  const password = req.body.password;

  try {
    // Look up the user by email
    const result = await db.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    if (result.rows.length > 0) {
      const user = result.rows[0];
      const storedPassword = user.password;

      // Compare submitted password with the stored one
      if (password === storedPassword) {
        res.render("secrets.ejs");
      } else {
        res.send("Incorrect Password");
      }
    } else {
      res.send("User not found");
    }
  } catch (err) {
    console.log(err);
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});