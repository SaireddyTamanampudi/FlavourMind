
const express = require("express");

const router = express.Router();

// Existing AI Recipe Recommendation API
router.post("/recommend", async (req, res) => {
  try {
    const { ingredients, top_n = 5 } = req.body;

    if (
      !ingredients ||
      (typeof ingredients === "string" && !ingredients.trim()) ||
      (Array.isArray(ingredients) && ingredients.length === 0)
    ) {
      return res.status(400).json({
        error: "Please enter ingredients",
      });
    }

    const requestedCount = Number(top_n);

    if (
      !Number.isInteger(requestedCount) ||
      requestedCount < 1
    ) {
      return res.status(400).json({
        error: "top_n must be a positive integer",
      });
    }

    const limit = Math.min(requestedCount, 50);

    console.log("Ingredients:", ingredients);
    console.log("Requested recipes:", limit);

    const mlResponse = await fetch(
      "http://127.0.0.1:5001/recommend",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ingredients: ingredients,
          top_n: limit,
        }),
      }
    );

    const data = await mlResponse.json();

    if (!mlResponse.ok) {
      return res.status(mlResponse.status).json(data);
    }

    console.log(
      "Recipes received from Flask:",
      data.recommendations?.length ?? 0
    );

    return res.json(data);
  } catch (error) {
    console.error("Recipe API Error:", error.message);

    return res.status(500).json({
      error: "Unable to get recipe recommendations",
    });
  }
});

// New Smart Leftover Recipe Recommendation API
router.post("/recommend-leftovers", async (req, res) => {
  try {
    const { leftovers, top_n = 5 } = req.body;

    if (
      typeof leftovers !== "string" ||
      !leftovers.trim()
    ) {
      return res.status(400).json({
        error: "Please enter leftover food",
      });
    }

    const requestedCount = Number(top_n);

    if (
      !Number.isInteger(requestedCount) ||
      requestedCount < 1
    ) {
      return res.status(400).json({
        error: "top_n must be a positive integer",
      });
    }

    const limit = Math.min(requestedCount, 5);

    console.log("Leftover food:", leftovers);

    const mlResponse = await fetch(
      "http://127.0.0.1:5001/recommend-leftovers",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          leftovers: leftovers,
          top_n: limit,
        }),
      }
    );

    const data = await mlResponse.json();

    if (!mlResponse.ok) {
      return res.status(mlResponse.status).json(data);
    }

    console.log(
      "Leftover recipes received:",
      data.recommendations?.length ?? 0
    );

    return res.json(data);
  } catch (error) {
    console.error("Leftover API Error:", error.message);

    return res.status(500).json({
      error: "Unable to get leftover recipe recommendations",
    });
  }
});

module.exports = router;
