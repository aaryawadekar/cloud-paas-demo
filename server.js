
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// Home page
app.get("/", (req, res) => {
    res.send(`
        <h1>Welcome to PaaS Cloud Computing!</h1>
        <h2>Application deployed on Render</h2>
        <h3>Aarya Wadekar (33381)</h3>
        <p>This is a dynamic Node.js application.</p>
    `);
});

// API endpoint
app.get("/api/info", (req, res) => {
    res.json({
        service: "PaaS",
        platform: "Render",
        message: "Application running successfully!",
        status: "Active"
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});