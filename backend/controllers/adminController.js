const PersonalityQuestion = require("../models/PersonalityQuestion");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// Admin login
const adminLogin = async (req, res) => {
  try {
    const { username, password, email } = req.body;

    // Check credentials against .env variables
    const isValidUsername = username === process.env.ADMIN_USERNAME;
    const isValidPassword = password === process.env.ADMIN_PASSWORD;
    const isValidEmail = email === process.env.ADMIN_EMAIL;

    if (!isValidUsername || !isValidPassword || !isValidEmail) {
      return res.status(401).json({
        success: false,
        message: "اطلاعات ورود ادمین اشتباه است",
      });
    }

    // Generate admin JWT token
    const token = jwt.sign(
      {
        username: process.env.ADMIN_USERNAME,
        email: process.env.ADMIN_EMAIL,
        role: "admin",
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.status(200).json({
      success: true,
      message: "ورود ادمین با موفقیت انجام شد",
      token,
      admin: {
        username: process.env.ADMIN_USERNAME,
        email: process.env.ADMIN_EMAIL,
        role: "admin",
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "خطا در ورود ادمین",
      error: error.message,
    });
  }
};

// Create question (Admin only)
const createQuestion = async (req, res) => {
  try {
    const { question_text, question_type, options } = req.body;

    const newQuestion = new PersonalityQuestion({
      question_text,
      question_type,
      options,
    });

    await newQuestion.save();

    res.status(201).json({
      message: "سوال با موفقیت ایجاد شد",
      question: newQuestion,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "خطا در ایجاد سوال", error: error.message });
  }
};

// Get all questions (Admin only)
const getAllQuestions = async (req, res) => {
  try {
    const questions = await PersonalityQuestion.find();

    res.status(200).json({
      message: "سوالات با موفقیت دریافت شد",
      questions,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "خطا در دریافت سوالات", error: error.message });
  }
};

// Update question (Admin only)
const updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const { question_text, question_type, options } = req.body;

    const updatedQuestion = await PersonalityQuestion.findByIdAndUpdate(
      id,
      { question_text, question_type, options },
      { new: true }
    );

    if (!updatedQuestion) {
      return res.status(404).json({ message: "سوال یافت نشد" });
    }

    res.status(200).json({
      message: "سوال با موفقیت به‌روزرسانی شد",
      question: updatedQuestion,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "خطا در به‌روزرسانی سوال", error: error.message });
  }
};

// Delete question (Admin only)
const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedQuestion = await PersonalityQuestion.findByIdAndDelete(id);

    if (!deletedQuestion) {
      return res.status(404).json({ message: "سوال یافت نشد" });
    }

    res.status(200).json({
      message: "سوال با موفقیت حذف شد",
    });
  } catch (error) {
    res.status(500).json({ message: "خطا در حذف سوال", error: error.message });
  }
};

module.exports = {
  adminLogin,
  createQuestion,
  getAllQuestions,
  updateQuestion,
  deleteQuestion,
};
