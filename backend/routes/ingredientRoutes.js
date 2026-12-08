const express = require("express");
const Ingredient = require("../models/Ingredient");

const router = express.Router();

// GET - View all ingredients
router.get("/", async (req, res) => {
  try {
    const ingredients = await Ingredient.find().sort({
      createdAt: -1,
    });

    res.json(ingredients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Add ingredient
router.post("/", async (req, res) => {
  try {
    const ingredient = await Ingredient.create(req.body);
    res.status(201).json(ingredient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - Remove ingredient
router.delete("/:id", async (req, res) => {
  try {
    const ingredient = await Ingredient.findByIdAndDelete(
      req.params.id
    );

    if (!ingredient) {
      return res.status(404).json({
        message: "Ingredient not found",
      });
    }

    res.json({ message: "Ingredient deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;