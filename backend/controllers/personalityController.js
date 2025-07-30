const PersonalityQuestion = require("../models/PersonalityQuestion");
const PersonalityAnswer = require("../models/PersonalityAnswer");

// Get questions for user
const getQuestions = async (req, res) => {
  try {
    const questions = await PersonalityQuestion.find().select("-__v");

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

// Submit answer
const submitAnswer = async (req, res) => {
  try {
    const { question_id, answer } = req.body;
    const user_id = req.user._id;

    // Check if question exists
    const question = await PersonalityQuestion.findById(question_id);
    if (!question) {
      return res.status(404).json({ message: "سوال یافت نشد" });
    }

    // Check if user already answered this question
    const existingAnswer = await PersonalityAnswer.findOne({
      user_id,
      question_id,
    });

    if (existingAnswer) {
      // Update existing answer
      existingAnswer.answer = answer;
      await existingAnswer.save();

      return res.status(200).json({
        message: "پاسخ با موفقیت به‌روزرسانی شد",
        answer: existingAnswer,
      });
    }

    // Create new answer
    const newAnswer = new PersonalityAnswer({
      user_id,
      question_id,
      answer,
    });

    await newAnswer.save();

    res.status(201).json({
      message: "پاسخ با موفقیت ثبت شد",
      answer: newAnswer,
    });
  } catch (error) {
    res.status(500).json({ message: "خطا در ثبت پاسخ", error: error.message });
  }
};

// Submit multiple answers
const submitAnswers = async (req, res) => {
  try {
    const { answers } = req.body; // Array of {question_id, answer}
    const user_id = req.user._id;

    const results = [];

    for (const answerData of answers) {
      const { question_id, answer } = answerData;

      // Check if question exists
      const question = await PersonalityQuestion.findById(question_id);
      if (!question) {
        continue; // Skip invalid questions
      }

      // Check if user already answered this question
      const existingAnswer = await PersonalityAnswer.findOne({
        user_id,
        question_id,
      });

      if (existingAnswer) {
        // Update existing answer
        existingAnswer.answer = answer;
        await existingAnswer.save();
        results.push(existingAnswer);
      } else {
        // Create new answer
        const newAnswer = new PersonalityAnswer({
          user_id,
          question_id,
          answer,
        });
        await newAnswer.save();
        results.push(newAnswer);
      }
    }

    res.status(200).json({
      message: "پاسخ‌ها با موفقیت ثبت شد",
      answers: results,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "خطا در ثبت پاسخ‌ها", error: error.message });
  }
};

// Get user's answers
const getUserAnswers = async (req, res) => {
  try {
    const user_id = req.user._id;

    const answers = await PersonalityAnswer.find({ user_id })
      .populate("question_id", "question_text question_type options")
      .select("-__v");

    res.status(200).json({
      message: "پاسخ‌های کاربر با موفقیت دریافت شد",
      answers,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "خطا در دریافت پاسخ‌ها", error: error.message });
  }
};

module.exports = {
  getQuestions,
  submitAnswer,
  submitAnswers,
  getUserAnswers,
};
