const express = require("express");
const app = express();
const path = require("path");
const rateLimit = require("express-rate-limit");
const mongoose = require('mongoose')
require('dotenv').config();
const time = require('response-time');

const MONGO_URI = process.env.MONGO_URI;
mongoose.connect(MONGO_URI).then(() => console.log('MongoDB connected successfully'))

app.use(time());

// 2. Parses incoming JSON requests (needed to read req.body.username)
app.use(express.json());

// --- Rate Limiters ---

// LIMITER #1: GENERAL (IP-based)
// This applies to ALL requests and protects against general flooding.
const generalRateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 15 minutes
    max: 2, // Limit each IP to 100 requests per windowMs
    message: "Too many requests from this IP, please try again after 15 minutes."
});




// LIMITER #2: LOGIN (Username-based)
// This is stricter and is ONLY for the login route.
// It prevents someone from trying to guess a single user's password.
const loginRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 2, // Limit each username to 5 login attempts per windowMs
    message: "Too many login attempts for this account. Please try again after 15 minutes.",
    keyGenerator: (req, res) => {
        // Use the username from the JSON body as the key
        return req.body.username;
    },
    statusCode: 429
});


// --- Routes ---

// GET routes are only affected by the general, IP-based limiter
app.get('/',generalRateLimiter, (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// A safe, whitelisted dynamic route
const allowedPages = ['about', 'contact'];
app.get('/:name', (req, res) => {
    const filename = req.params.name;
    if (allowedPages.includes(filename)) {
        res.sendFile(path.join(__dirname, `${filename}.html`));
    } else {
        res.status(404).send("Page not found");
    }
});


// POST route for handling logins
// IMPORTANT: We apply the specific loginRateLimiter here as middleware
app.post('/login', loginRateLimiter, (req, res) => {
    const { username, password } = req.body;

    // --- !! IMPORTANT !! ---
    // This is where you would put your actual authentication logic.
    // 1. Find the user in your database by `username`.
    // 2. If the user exists, compare the hashed password.
    // 3. If the password is correct, send a success response (e.g., a token).
    // 4. If the password is NOT correct, send an error.
    
    console.log(`Login attempt for user: ${username}`);

    // Example logic:
    if (username === "admin" && password === "password123") {
        res.status(200).json({ "message": "Login successful!" });
    } else {
        // It's a good security practice to send a generic error message
        // to avoid confirming whether a username exists or not.
        res.status(401).json({ "message": "Invalid username or password." });
    }
});


// --- Server Start ---

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`My First Express Server running on http://localhost:${PORT}`);
});