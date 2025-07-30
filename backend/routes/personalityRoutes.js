const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  getQuestions,
  submitAnswer,
  submitAnswers,
  getUserAnswers,
} = require("../controllers/personalityController");

// User routes for personality test
router.get("/questions", authMiddleware, getQuestions);
router.post("/answer", authMiddleware, submitAnswer);
router.post("/answers", authMiddleware, submitAnswers);
router.get("/my-answers", authMiddleware, getUserAnswers);

module.exports = router;
