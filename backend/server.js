const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// Import Pilot model
const Pilot = require("./models/pilot");

// Import Pilot routes
const pilotRoutes = require("./routes/pilotRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Pilot REST API routes
app.use("/pilots", pilotRoutes);

// Connect to MongoDB
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error.message);
    });

// Home route
app.get("/", (req, res) => {
    res.send("SkyTrack Aviation Academy API is running!");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});