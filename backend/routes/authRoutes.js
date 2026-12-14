const express = require("express");
const router = express.Router();
const {
  register,
  login,
  getProfile,
  updateProfile,
} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

// Register route
router.post("/register", register);

// Login route
router.post("/login", login);

// Get profile route (protected)
router.get("/profile", authMiddleware, getProfile);

// Update profile route (protected)
router.put("/profile", authMiddleware, updateProfile);

module.exports = router;
