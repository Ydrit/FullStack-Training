import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import bcrypt from "bcrypt";
import passport from "passport";
import { Strategy } from "passport-local";
import session from "express-session";
import env from "dotenv";

const app = express();
const port = 3000;
// Number of salt rounds for bcrypt (higher = more secure but slower)
const saltRounds = 10;
// Load environment variables from the .env file into process.env
env.config();

// Set up sessions so users stay logged in between requests
// The session secret now comes from the .env file instead of being hardcoded
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);
// Parse form data from POST requests (available in req.body)
app.use(bodyParser.urlencoded({ extended: true }));
// Serve static files (CSS, images, etc.) from the "public" folder
app.use(express.static("public"));

// Initialize Passport and let it use the session (must come after session setup)
app.use(passport.initialize());
app.use(passport.session());

// PostgreSQL connection settings, read from the .env file
const db = new pg.Client({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});
db.connect();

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

// Log the user out and send them back to the home page
app.get("/logout", (req, res) => {
  req.logout(function (err) {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  });
});

// Protected page: only accessible when logged in
app.get("/secrets", (req, res) => {
  // console.log(req.user);
  if (req.isAuthenticated()) {
    res.render("secrets.ejs");
  } else {
    // Not logged in, so send them to the login page
    res.redirect("/login");
  }
});

// Handle login using the "local" strategy defined below
app.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/secrets",
    failureRedirect: "/login",
  })
);

// Handle new user registration
app.post("/register", async (req, res) => {
  // Form fields come from the inputs named "username" and "password"
  const email = req.body.username;
  const password = req.body.password;

  try {
    // Check if the email is already registered
    const checkResult = await db.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (checkResult.rows.length > 0) {
      // Email already exists, so send them to log in instead
      req.redirect("/login");
    } else {
      // Hash the password before saving it
      bcrypt.hash(password, saltRounds, async (err, hash) => {
        if (err) {
          console.error("Error hashing password:", err);
        } else {
          // RETURNING * gives back the newly created user row
          const result = await db.query(
            "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING *",
            [email, hash]
          );
          const user = result.rows[0];
          // Log the new user in right away, then go to the secrets page
          req.login(user, (err) => {
            console.log("success");
            res.redirect("/secrets");
          });
        }
      });
    }
  } catch (err) {
    console.log(err);
  }
});

// Passport "local" strategy: checks the username and password on login
passport.use(
  new Strategy(async function verify(username, password, cb) {
    try {
      // Look up the user by email (passport-local uses the "username" field)
      const result = await db.query("SELECT * FROM users WHERE email = $1 ", [
        username,
      ]);
      if (result.rows.length > 0) {
        const user = result.rows[0];
        const storedHashedPassword = user.password;
        // Compare the submitted password with the stored hash
        bcrypt.compare(password, storedHashedPassword, (err, valid) => {
          if (err) {
            //Error with password check
            console.error("Error comparing passwords:", err);
            return cb(err);
          } else {
            if (valid) {
              //Passed password check
              return cb(null, user);
            } else {
              //Did not pass password check
              return cb(null, false);
            }
          }
        });
      } else {
        return cb("User not found");
      }
    } catch (err) {
      console.log(err);
    }
  })
);

// Save the user object into the session
passport.serializeUser((user, cb) => {
  cb(null, user);
});
// Retrieve the user object from the session on each request
passport.deserializeUser((user, cb) => {
  cb(null, user);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});