// Import dependencies
import express from "express";          // Web framework
import bodyParser from "body-parser";   // Parses form data from requests
import pg from "pg";                    // PostgreSQL client

// Database connection settings
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "world",
  password: "X",   // Note: move to an environment variable in real projects
  port: 5432,
});

// Create the Express app
const app = express();
const port = 3000;

// Open the database connection
db.connect();

// Load all countries/capitals into memory once at startup
let quiz = [];
db.query("SELECT * FROM capitals", (err, res) => {
  if (err) {
    console.error("Error executing query", err.stack);
  } else {
    quiz = res.rows; // Save rows as quiz questions
  }
  db.end(); // Close the connection (data is already in memory)
});

// Tracks the player's score
let totalCorrect = 0;

// Middleware
app.use(bodyParser.urlencoded({ extended: true })); // Read form submissions
app.use(express.static("public"));                  // Serve static files (CSS, images)

// Holds the question currently being asked
let currentQuestion = {};

// GET home page: reset score and show the first question
app.get("/", async (req, res) => {
  totalCorrect = 0;
  await nextQuestion();
  console.log(currentQuestion);
  res.render("index.ejs", { question: currentQuestion });
});

// POST answer: check the user's answer and show the next question
app.post("/submit", (req, res) => {
  let answer = req.body.answer.trim(); // Remove extra spaces
  let isCorrect = false;

  // Case-insensitive comparison with the correct capital
  if (currentQuestion.capital.toLowerCase() === answer.toLowerCase()) {
    totalCorrect++;
    console.log(totalCorrect);
    isCorrect = true;
  }

  nextQuestion(); // Pick a new random country
  res.render("index.ejs", {
    question: currentQuestion,
    wasCorrect: isCorrect,
    totalScore: totalCorrect,
  });
});

// Picks a random country from the quiz list
async function nextQuestion() {
  const randomCountry = quiz[Math.floor(Math.random() * quiz.length)];
  currentQuestion = randomCountry;
}

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});