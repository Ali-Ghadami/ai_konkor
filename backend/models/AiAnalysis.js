const mongoose = require("mongoose");

const aiAnalysisSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  submitted_rank: {
    type: Number,
    required: true,
  },
  ai_result_json: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("AiAnalysis", aiAnalysisSchema);
