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
        birth_year: newUser.birth_year,
        grade_level: newUser.grade_level,
        field_of_study: newUser.field_of_study,
        quota: newUser.quota,
        type: newUser.type,
        rank_quota: newUser.rank_quota,
        country_rank: newUser.country_rank,
        school_name: newUser.school_name,
        address: newUser.address,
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
        school_name: user.school_name,
        address: user.address,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "خطا در ورود", error: error.message });
  }
};

// Get user profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password_hash");

    if (!user) {
      return res.status(404).json({ message: "کاربر یافت نشد" });
    }

    res.status(200).json({
      message: "پروفایل با موفقیت دریافت شد",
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
        school_name: user.school_name,
        address: user.address,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "خطا در دریافت پروفایل", error: error.message });
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      birth_year,
      grade_level,
      field_of_study,
      quota,
      type,
      rank_quota,
      country_rank,
      school_name,
      address,
    } = req.body;

    // Validation - check required fields
    if (
      !first_name ||
      !last_name ||
      !birth_year ||
      !grade_level ||
      !field_of_study ||
      !quota ||
      !type ||
      !rank_quota ||
      !country_rank
    ) {
      return res
        .status(400)
        .json({ message: "تمام فیلدهای اجباری باید پر شوند" });
    }

    // Validate enum fields
    const validGradeLevels = [
      "هفتم",
      "هشتم",
      "نهم",
      "دهم",
      "یازدهم",
      "دوازدهم",
      "پشت کنکوری",
    ];
    const validFieldsOfStudy = ["ریاضی", "تجربی", "انسانی"];
    const validQuotas = ["منطقه 1", "منطقه 2", "منطقه 3"];
    const validTypes = [
      "آزاد",
      "مناطق",
      "ایثارگران 25 درصد",
      "ایثارگران 5 درصد",
      "رزمندگان",
      "خانواده شهدا",
      "بهیاران",
      "مناطق سیل زده",
    ];

    if (!validGradeLevels.includes(grade_level)) {
      return res.status(400).json({ message: "پایه تحصیلی نامعتبر است" });
    }

    if (!validFieldsOfStudy.includes(field_of_study)) {
      return res.status(400).json({ message: "رشته تحصیلی نامعتبر است" });
    }

    if (!validQuotas.includes(quota)) {
      return res.status(400).json({ message: "سهمیه نامعتبر است" });
    }

    if (!validTypes.includes(type)) {
      return res.status(400).json({ message: "نوع سهمیه نامعتبر است" });
    }

    // Validate numeric fields
    if (isNaN(birth_year) || birth_year < 1300 || birth_year > 1420) {
      return res.status(400).json({ message: "سال تولد نامعتبر است" });
    }

    if (isNaN(rank_quota) || rank_quota < 1) {
      return res.status(400).json({ message: "رتبه در سهمیه نامعتبر است" });
    }

    if (isNaN(country_rank) || country_rank < 1) {
      return res.status(400).json({ message: "رتبه کشوری نامعتبر است" });
    }

    // Update user
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        first_name,
        last_name,
        birth_year,
        grade_level,
        field_of_study,
        quota,
        type,
        rank_quota,
        country_rank,
        school_name,
        address,
      },
      { new: true, runValidators: true }
    ).select("-password_hash");

    if (!updatedUser) {
      return res.status(404).json({ message: "کاربر یافت نشد" });
    }

    res.status(200).json({
      message: "پروفایل با موفقیت به‌روزرسانی شد",
      user: {
        id: updatedUser._id,
        first_name: updatedUser.first_name,
        last_name: updatedUser.last_name,
        phone_number: updatedUser.phone_number,
        birth_year: updatedUser.birth_year,
        grade_level: updatedUser.grade_level,
        field_of_study: updatedUser.field_of_study,
        quota: updatedUser.quota,
        type: updatedUser.type,
        rank_quota: updatedUser.rank_quota,
        country_rank: updatedUser.country_rank,
        school_name: updatedUser.school_name,
        address: updatedUser.address,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "خطا در به‌روزرسانی پروفایل", error: error.message });
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
};
