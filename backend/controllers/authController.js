const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register controller
const register = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      birth_year,
      grade_level,
      field_of_study,
      quota,
      phone_number,
      password,
      address,
      school_name,
      rank_quota,
      country_rank,
      type,
    } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ phone_number });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "کاربری با این شماره تماس قبلاً ثبت‌نام کرده است" });
    }

    // Hash password
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);

    // Create new user
    const newUser = new User({
      first_name,
      last_name,
      birth_year,
      grade_level,
      field_of_study,
      quota,
      type,
      rank_quota,
      country_rank,
      phone_number,
      password_hash,
      address,
      school_name,
    });

    await newUser.save();

    // Generate JWT token
    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE,
    });

    res.status(201).json({
      message: "ثبت‌نام با موفقیت انجام شد",
      token,
      user: {
        id: newUser._id,
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        phone_number: newUser.phone_number,
        birth_year: user.birth_year,
        grade_level: user.grade_level,
        field_of_study: user.field_of_study,
        quota: user.quota,
        type: user.type,
        rank_quota: user.rank_quota,
        country_rank: user.country_rank,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "خطا در ثبت‌نام", error: error.message });
  }
};

// Login controller
const login = async (req, res) => {
  try {
    const { phone_number, password } = req.body;

    // Find user by phone number
    const user = await User.findOne({ phone_number });
    if (!user) {
      return res
        .status(400)
        .json({ message: "شماره تماس یا رمز عبور اشتباه است" });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      return res
        .status(400)
        .json({ message: "شماره تماس یا رمز عبور اشتباه است" });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE,
    });

    res.status(200).json({
      message: "ورود با موفقیت انجام شد",
      token,
      user: {
        id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        phone_number: user.phone_number,
        birth_year: user.birth_year,
        grade_level: user.grade_level,
        field_of_study: user.field_of_study,
        quota: user.quota,
        type: user.type,
        rank_quota: user.rank_quota,
        country_rank: user.country_rank,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "خطا در ورود", error: error.message });
  }
};

module.exports = {
  register,
  login,
};
