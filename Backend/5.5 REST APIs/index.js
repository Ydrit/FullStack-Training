import express from "express";
import axios from "axios";
import bodyParser from "body-parser"; // Parses form data from requests

const app = express();
const port = 3000;
const API_URL = "https://secrets-api.appbrewery.com";

// Bearer Token: authenticates requests to the API
const yourBearerToken = "YOUR_BEARER_TOKEN";
const config = {
  headers: { Authorization: `Bearer ${yourBearerToken}` },
};

// Makes submitted form data available in req.body
app.use(bodyParser.urlencoded({ extended: true }));

// Home route: displays the initial page
app.get("/", (req, res) => {
  res.render("index.ejs", { content: "Waiting for data..." });
});

// GET: Retrieves a secret using its ID
app.post("/get-secret", async (req, res) => {
  const searchId = req.body.id; // Gets the ID from the submitted form
  try {
    const result = await axios.get(API_URL + "/secrets/" + searchId, config);
    res.render("index.ejs", { content: JSON.stringify(result.data) });
  } catch (error) {
    res.render("index.ejs", {
      content: JSON.stringify(error.response?.data ?? error.message),
    }); // Displays the API error if the request fails
  }
});

// POST: Creates a new secret
app.post("/post-secret", async (req, res) => {
  try {
    // Sends the submitted form data as the request body
    const result = await axios.post(API_URL + "/secrets", req.body, config);
    res.render("index.ejs", { content: JSON.stringify(result.data) });
  } catch (error) {
    res.render("index.ejs", {
      content: JSON.stringify(error.response?.data ?? error.message),
    });
  }
});

// PUT: Replaces or updates a secret using its ID
app.post("/put-secret", async (req, res) => {
  const searchId = req.body.id;
  try {
    const result = await axios.put(
      API_URL + "/secrets/" + searchId,
      req.body,
      config // Sends the authorization token
    );
    res.render("index.ejs", { content: JSON.stringify(result.data) });
  } catch (error) {
    res.render("index.ejs", {
      content: JSON.stringify(error.response?.data ?? error.message),
    });
  }
});

// PATCH: Updates specific fields of an existing secret
app.post("/patch-secret", async (req, res) => {
  const searchId = req.body.id;
  try {
    const result = await axios.patch(
      API_URL + "/secrets/" + searchId,
      req.body,
      config
    );
    res.render("index.ejs", { content: JSON.stringify(result.data) });
  } catch (error) {
    res.render("index.ejs", {
      content: JSON.stringify(error.response?.data ?? error.message),
    });
  }
});

// DELETE: Removes a secret using its ID
app.post("/delete-secret", async (req, res) => {
  const searchId = req.body.id;
  try {
    const result = await axios.delete(
      API_URL + "/secrets/" + searchId,
      config
    );
    res.render("index.ejs", { content: JSON.stringify(result.data) });
  } catch (error) {
    res.render("index.ejs", {
      content: JSON.stringify(error.response?.data ?? error.message),
    });
  }
});

// Starts the server on port 3000
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});