// Defines routes for retrieving and managing event categories.

const express = require("express");
const router = express.Router();

const {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

// Public route
router.get("/", getAllCategories);

// Admin routes
router.post("/", protect, allowRoles("ADMIN"), createCategory);
router.put("/:categoryId", protect, allowRoles("ADMIN"), updateCategory);
router.delete("/:categoryId", protect, allowRoles("ADMIN"), deleteCategory);

module.exports = router;