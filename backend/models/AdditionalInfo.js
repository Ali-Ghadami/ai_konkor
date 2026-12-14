const mongoose = require("mongoose");

const additionalInfoSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  retake_exam_interest: {
    type: String,
    required: true,
    enum: ["بله", "خیر", "مطمئن نیستم"],
  },
  job_type_preference: {
    type: String,
    required: true,
    enum: ["دولتی", "کار آزاد", "هر دو", "هنوز تصمیم ندارم"],
  },
  diploma_grade: {
    type: Number,
    min: 0,
    max: 20,
  },
  career_concern: {
    type: String,
    maxlength: 1000,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  updated_at: {
    type: Date,
    default: Date.now,
  },
});

// Update the updated_at field before saving
additionalInfoSchema.pre("save", function (next) {
  this.updated_at = Date.now();
  next();
});

module.exports = mongoose.model("AdditionalInfo", additionalInfoSchema);
