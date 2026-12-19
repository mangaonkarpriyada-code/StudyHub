require("dotenv").config();

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const authRoutes = require("./src/routes/authRoutes");
const resourceRoutes = require("./src/routes/resourceRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "StudyHub API is running." });
});

app.use("/api/auth", authRoutes);
app.use("/api/resources", resourceRoutes);

// Send the main page for the root URL.
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

async function startServer() {
  // MongoDB is optional for the first demo. Without a URI, the app still runs
  // and uses the sample resource list; registration/login require MongoDB.
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log("Connected to MongoDB.");
    } catch (error) {
      console.error("MongoDB connection failed:", error.message);
      console.log("The website will still start, but account features need MongoDB.");
    }
  } else {
    console.log("MONGODB_URI not set. Running in demo mode.");
  }

  app.listen(PORT, () => {
    console.log(`StudyHub is running at http://localhost:${PORT}`);
  });
}

startServer();
