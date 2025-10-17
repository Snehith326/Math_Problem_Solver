// server.js
const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Serve static files from the frontend directory
app.use(express.static(path.join(__dirname)));

// Health check for frontend server
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Frontend server running" });
});

// Fallback route to index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Frontend running on http://localhost:${PORT}`);
});
