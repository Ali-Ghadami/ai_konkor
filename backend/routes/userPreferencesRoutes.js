const express = require("express");
const router = express.Router();
const {
  getEducationalPreferences,
  saveEducationalPreferences,
  getAdditionalInfo,
  saveAdditionalInfo,
} = require("../controllers/userPreferencesController");
const authMiddleware = require("../middleware/authMiddleware");

// Educational Preferences routes
router.get(
  "/educational-preferences",
  authMiddleware,
  getEducationalPreferences
);
router.post(
  "/educational-preferences",
  authMiddleware,
  saveEducationalPreferences
);
router.put(
  "/educational-preferences",
  authMiddleware,
  saveEducationalPreferences
);

// Additional Info routes
router.get("/additional-info", authMiddleware, getAdditionalInfo);
router.post("/additional-info", authMiddleware, saveAdditionalInfo);
router.put("/additional-info", authMiddleware, saveAdditionalInfo);

module.exports = router;
