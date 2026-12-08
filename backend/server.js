
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const ingredientRoutes = require("./routes/ingredientRoutes");
const recipeRoutes = require("./routes/recipeRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/ingredients", ingredientRoutes);
app.use("/api/recipes", recipeRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Flavour Mind Backend is Running!");
});

// Start Backend Server
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully!");

    const PORT = Number(process.env.PORT) || 5000;

    const server = app.listen(PORT, "127.0.0.1", () => {
      console.log(
        `Flavour Mind Backend running at http://127.0.0.1:${PORT}`
      );
    });

    // Diagnose server errors
    server.on("error", (error) => {
      console.error("SERVER ERROR:", error);
    });

    server.on("close", () => {
      console.log("SERVER CLOSED");
    });

    process.on("beforeExit", (code) => {
      console.log("NODE BEFORE EXIT:", code);
    });

    process.on("exit", (code) => {
      console.log("NODE EXIT:", code);
    });

  } catch (error) {
    console.error(
      "Backend Startup Failed:",
      error.message
    );

    process.exitCode = 1;
  }
}

startServer();
