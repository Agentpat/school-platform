const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");


// Load environment variables
dotenv.config();


// Initialize Express
const app = express();


// Connect Database
connectDB();


// Middlewares
app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
    })
);

app.use(express.json());


// Health Check Route
app.get("/", (req, res) => {

    res.status(200).json({
        success: true,
        message: "School Platform API Running 🚀",
        environment: process.env.NODE_ENV || "development"
    });

});


// Server Port
const PORT = process.env.PORT || 5000;


// Start Server
app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});