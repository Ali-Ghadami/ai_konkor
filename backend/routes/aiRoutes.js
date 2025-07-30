const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  analyzeRank,
  getUserAnalyses,
  getAnalysisById,
  deleteAnalysis,
  checkAiApiHealth,
} = require("../controllers/aiController");

// محافظت تمام route ها با احراز هویت
router.use(authMiddleware);

// تحلیل رتبه
router.post("/analyze", analyzeRank);

// دریافت تاریخچه تحلیل‌ها
router.get("/analyses", getUserAnalyses);

// دریافت یک تحلیل خاص
router.get("/analyses/:id", getAnalysisById);

// حذف تحلیل
router.delete("/analyses/:id", deleteAnalysis);

// بررسی وضعیت API مدل
router.get("/health", checkAiApiHealth);

module.exports = router;
