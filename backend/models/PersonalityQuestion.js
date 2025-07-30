const mongoose = require("mongoose");

const personalityQuestionSchema = new mongoose.Schema({
  question_text: {
    type: String,
    required: true,
  },
  question_type: {
    type: String,
    required: true,
    enum: ["multiple_choice", "descriptive"],
  },
  options: {
    type: mongoose.Schema.Types.Mixed,
    required: false,
  },
});

module.exports = mongoose.model(
  "PersonalityQuestion",
  personalityQuestionSchema
);
