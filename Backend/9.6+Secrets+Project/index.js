import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import bcrypt from "bcrypt";
import passport from "passport";
import { Strategy } from "passport-local";
import GoogleStrategy from "passport-google-oauth2";
import session from "express-session";
import env from "dotenv";

const app = express();
const port = 3000;
// Number of salt rounds for bcrypt (higher = more secure but slower)
const saltRounds = 10;
// Load environment variables from the .env file into process.env
env.config();

// Set up sessions so users stay logged in between requests
// The session secret comes from the .env file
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

// Protected page: shows the logged-in user's secret
app.get("/secrets", async (req, res) => {
  console.log(req.user);

  ////////////////UPDATED GET SECRETS ROUTE/////////////////
  if (req.isAuthenticated()) {
    try {
      // Fetch this user's saved secret from the database
      const result = await db.query(
        `SELECT secret FROM users WHERE email = $1`,
        [req.user.email]
      );
      console.log(result);
      const secret = result.rows[0].secret;
      if (secret) {
        // Show the user's own secret
        res.render("secrets.ejs", { secret: secret });
      } else {
        // No secret saved yet, so show a default one
        res.render("secrets.ejs", { secret: "Jack Bauer is my hero." });
      }
    } catch (err) {
      console.log(err);
    }
  } else {
    // Not logged in, so send them to the login page
    res.redirect("/login");
  }
});

////////////////SUBMIT GET ROUTE/////////////////
// Page with the form for submitting a secret (logged-in users only)
app.get("/submit", function (req, res) {
  if (req.isAuthenticated()) {
    res.render("submit.ejs");
  } else {
    res.redirect("/login");
  }
});

// Start Google sign-in: redirects the user to Google's consent screen
// "scope" asks Google for the user's profile and email
app.get(
  "/auth/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

// Google redirects back here after the user signs in
// This URL must match the callback URL set in the Google Cloud console
app.get(
  "/auth/google/secrets",
  passport.authenticate("google", {
    successRedirect: "/secrets",
    failureRedirect: "/login",
  })
);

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


////////////////SUBMIT POST ROUTE/////////////////
// Save the submitted secret to the logged-in user's row
app.post("/submit", async function (req, res) {
  const submittedSecret = req.body.secret;
  console.log(req.user);
  try {
    // Identify the user by the email stored in the session
    await db.query(`UPDATE users SET secret = $1 WHERE email = $2`, [
      submittedSecret,
      req.user.email,
    ]);
    // Go back to the secrets page to show the new secret
    res.redirect("/secrets");
  } catch (err) {
    console.log(err);
  }
});

// Passport "local" strategy: checks the username and password on login
passport.use(
  "local",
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
            // Error while checking the password
            console.error("Error comparing passwords:", err);
            return cb(err);
          } else {
            if (valid) {
              // Password matches: log the user in
              return cb(null, user);
            } else {
              // Wrong password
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

// Passport "google" strategy: handles sign-in with a Google account
passport.use(
  "google",
  new GoogleStrategy(
    {
      // Credentials from your Google Cloud project, stored in .env
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      // Where Google sends the user after they sign in
      callbackURL: "http://localhost:3000/auth/google/secrets",
      // Endpoint used to fetch the user's profile info
      userProfileURL: "https://www.googleapis.com/oauth2/v3/userinfo",
    },
    // Runs after Google confirms the user's identity
    async (accessToken, refreshToken, profile, cb) => {
      try {
        // Check if this Google email already exists in our database
        const result = await db.query("SELECT * FROM users WHERE email = $1", [
          profile.email,
        ]);
        if (result.rows.length === 0) {
          // First time with Google: create the user
          // The password is just a placeholder, since Google handles authentication
          const newUser = await db.query(
            "INSERT INTO users (email, password) VALUES ($1, $2)",
            [profile.email, "google"]
          );
          return cb(null, newUser.rows[0]);
        } else {
          // Existing user: log them in
          return cb(null, result.rows[0]);
        }
      } catch (err) {
        return cb(err);
      }
    }
  )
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