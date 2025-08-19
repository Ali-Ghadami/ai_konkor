const mongoose = require("mongoose");
const { register } = require("../controllers/authController");

const userSchema = new mongoose.Schema({
  first_name: {
    type: String,
    required: true,
    maxlength: 255,
  },
  last_name: {
    type: String,
    required: true,
    maxlength: 255,
  },
  birth_year: {
    type: Number,
    required: true,
  },
  grade_level: {
    type: String,
    required: true,
    enum: ["هفتم", "هشتم", "نهم", "دهم", "یازدهم", "دوازدهم", "پشت کنکوری"],
  },
  field_of_study: {
    type: String,
    required: true,
    enum: ["ریاضی", "تجربی", "انسانی"],
  },
  quota: {
    type: String,
    required: true,
    enum: ["منطقه 1", "منطقه 2", "منطقه 3"],
  },
  type: {
    type: String,
    require: true,
    enum: [
      "آزاد",
      "مناطق",
      "ایثارگران 25 درصد",
      "ایثارگران 5 درصد",
      "رزمندگان",
      "خانواده شهدا",
      "بهیاران",
      "مناطق سیل زده",
    ],
  },
  rank_quota: {
    type: Number,
    required: true,
  },
  country_rank: {
    type: Number,
    required: true,
  },
  phone_number: {
    type: String,
    required: true,
    unique: true,
    maxlength: 20,
  },
  password_hash: {
    type: String,
    required: true,
    maxlength: 255,
  },
  address: {
    type: String,
    required: false,
  },
  school_name: {
    type: String,
    required: false,
    maxlength: 255,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User", userSchema);
