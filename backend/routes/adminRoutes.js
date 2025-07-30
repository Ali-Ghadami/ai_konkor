const express = require("express");
const router = express.Router();
const adminMiddleware = require("../middleware/adminMiddleware");
const {
  adminLogin,
  createQuestion,
  getAllQuestions,
  updateQuestion,
  deleteQuestion,
} = require("../controllers/adminController");

// Admin login route (no middleware needed)
router.post("/login", adminLogin);

// Admin routes for questions CRUD (protected with adminMiddleware)
router.post("/questions", adminMiddleware, createQuestion);
router.get("/questions", adminMiddleware, getAllQuestions);
router.put("/questions/:id", adminMiddleware, updateQuestion);
router.delete("/questions/:id", adminMiddleware, deleteQuestion);

module.exports = router;
