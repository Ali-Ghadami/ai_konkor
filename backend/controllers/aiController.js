const axios = require("axios");
const AiAnalysis = require("../models/AiAnalysis");
const User = require("../models/User");

// آدرس API مدل ماشین لرنینگ
const AI_API_URL = process.env.AI_API_URL || "http://localhost:8000";

// تحلیل رتبه کاربر
const analyzeRank = async (req, res) => {
  try {
    const { rotbe, threshold = 0.5 } = req.body;
    const userId = req.user._id;

    // اعتبارسنجی ورودی
    if (!rotbe || rotbe <= 0) {
      return res.status(400).json({
        success: false,
        message: "رتبه وارد شده نامعتبر است",
      });
    }

    // دریافت اطلاعات کاربر
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "کاربر یافت نشد",
      });
    }

    // تبدیل رشته تحصیلی به فرمت API
    let reshte;
    switch (user.field_of_study) {
      case "ریاضی":
        reshte = "riazi";
        break;
      case "تجربی":
        reshte = "tajrobi";
        break;
      case "انسانی":
        reshte = "ensani";
        break;
      default:
        return res.status(400).json({
          success: false,
          message: "رشته تحصیلی نامعتبر است",
        });
    }

    // تبدیل سهمیه به فرمت API
    let sahmie;
    switch (user.quota) {
      case "منطقه 1":
        sahmie = "m1";
        break;
      case "منطقه 2":
        sahmie = "m2";
        break;
      case "منطقه 3":
        sahmie = "m3";
        break;
      default:
        return res.status(400).json({
          success: false,
          message: "سهمیه نامعتبر است",
        });
    }

    // آماده‌سازی داده‌ها برای ارسال به مدل
    const aiRequestData = {
      reshte,
      sahmie,
      rotbe: parseInt(rotbe),
      threshold: parseFloat(threshold),
    };

    console.log("Sending data to AI API:", aiRequestData);

    // ارسال درخواست به API مدل
    const response = await axios.post(`${AI_API_URL}/predict`, aiRequestData, {
      timeout: 30000, // 30 second timeout
      headers: {
        "Content-Type": "application/json",
      },
    });

    const aiResult = response.data;
    console.log("AI API Response:", aiResult);

    // ذخیره نتیجه در دیتابیس
    const analysis = new AiAnalysis({
      user_id: userId,
      submitted_rank: parseInt(rotbe),
      ai_result_json: aiResult,
    });

    await analysis.save();

    res.status(200).json({
      success: true,
      message: "تحلیل با موفقیت انجام شد",
      analysis_id: analysis._id,
      submitted_rank: parseInt(rotbe),
      user_info: {
        name: `${user.first_name} ${user.last_name}`,
        field_of_study: user.field_of_study,
        quota: user.quota,
      },
      result: aiResult,
    });
  } catch (error) {
    console.error("خطا در تحلیل:", error);

    if (error.code === "ECONNREFUSED") {
      return res.status(503).json({
        success: false,
        message: "سرویس هوش مصنوعی در دسترس نیست. لطفاً بعداً تلاش کنید.",
        error: "AI service unavailable",
      });
    }

    if (error.response) {
      // خطا از API مدل
      return res.status(error.response.status).json({
        success: false,
        message: "خطا در تحلیل هوش مصنوعی",
        error: error.response.data,
      });
    }

    if (error.code === "ENOTFOUND") {
      return res.status(503).json({
        success: false,
        message: "آدرس سرویس هوش مصنوعی پیدا نشد",
        error: "AI service not found",
      });
    }

    res.status(500).json({
      success: false,
      message: "خطای سرور در تحلیل",
      error: error.message,
    });
  }
};

// دریافت تاریخچه تحلیل‌های کاربر
const getUserAnalyses = async (req, res) => {
  try {
    const userId = req.user._id;
    const { page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;

    const analyses = await AiAnalysis.find({ user_id: userId })
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate("user_id", "first_name last_name field_of_study quota");

    const total = await AiAnalysis.countDocuments({ user_id: userId });

    res.status(200).json({
      success: true,
      count: analyses.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      analyses,
    });
  } catch (error) {
    console.error("خطا در دریافت تحلیل‌ها:", error);
    res.status(500).json({
      success: false,
      message: "خطای سرور در دریافت تحلیل‌ها",
      error: error.message,
    });
  }
};

// دریافت یک تحلیل خاص
const getAnalysisById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const analysis = await AiAnalysis.findOne({
      _id: id,
      user_id: userId,
    }).populate("user_id", "first_name last_name field_of_study quota");

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: "تحلیل یافت نشد",
      });
    }

    res.status(200).json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error("خطا در دریافت تحلیل:", error);
    res.status(500).json({
      success: false,
      message: "خطای سرور در دریافت تحلیل",
      error: error.message,
    });
  }
};

// حذف تحلیل
const deleteAnalysis = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const analysis = await AiAnalysis.findOneAndDelete({
      _id: id,
      user_id: userId,
    });

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: "تحلیل یافت نشد",
      });
    }

    res.status(200).json({
      success: true,
      message: "تحلیل با موفقیت حذف شد",
    });
  } catch (error) {
    console.error("خطا در حذف تحلیل:", error);
    res.status(500).json({
      success: false,
      message: "خطای سرور در حذف تحلیل",
      error: error.message,
    });
  }
};

// بررسی وضعیت API مدل
const checkAiApiHealth = async (req, res) => {
  try {
    const response = await axios.get(`${AI_API_URL}/health`, {
      timeout: 5000,
    });

    res.status(200).json({
      success: true,
      message: "سرویس هوش مصنوعی در دسترس است",
      ai_api_status: response.data,
      ai_api_url: AI_API_URL,
    });
  } catch (error) {
    console.error("خطا در بررسی وضعیت API:", error);
    res.status(503).json({
      success: false,
      message: "سرویس هوش مصنوعی در دسترس نیست",
      ai_api_url: AI_API_URL,
      error: error.message,
    });
  }
};

module.exports = {
  analyzeRank,
  getUserAnalyses,
  getAnalysisById,
  deleteAnalysis,
  checkAiApiHealth,
};
