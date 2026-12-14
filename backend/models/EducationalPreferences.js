const mongoose = require("mongoose");

const educationalPreferencesSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  preferred_majors: {
    first: {
      type: String,
      required: true,
      maxlength: 255,
    },
    second: {
      type: String,
      required: true,
      maxlength: 255,
    },
    third: {
      type: String,
      required: true,
      maxlength: 255,
    },
  },
  preferred_universities: {
    first: {
      type: String,
      required: true,
      maxlength: 255,
    },
    second: {
      type: String,
      required: true,
      maxlength: 255,
    },
    third: {
      type: String,
      required: true,
      maxlength: 255,
    },
  },
  preferred_cities: {
    first: {
      type: String,
      required: true,
      maxlength: 255,
    },
    second: {
      type: String,
      required: true,
      maxlength: 255,
    },
    third: {
      type: String,
      required: true,
      maxlength: 255,
    },
  },
  selection_reason: {
    type: String,
    required: true,
    maxlength: 1000,
  },
  azad_university_interest: {
    type: String,
    required: true,
    enum: ["بله", "خیر", "فقط در صورت عدم قبولی دانشگاه دولتی"],
  },
  study_outside_city: {
    willing: {
      type: String,
      required: true,
      enum: ["بله", "خیر"],
    },
    reason: {
      type: String,
      maxlength: 500,
    },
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
educationalPreferencesSchema.pre("save", function (next) {
  this.updated_at = Date.now();
  next();
});

module.exports = mongoose.model(
  "EducationalPreferences",
  educationalPreferencesSchema
);
