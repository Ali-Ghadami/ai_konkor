const EducationalPreferences = require("../models/EducationalPreferences");
const AdditionalInfo = require("../models/AdditionalInfo");

// Get educational preferences
const getEducationalPreferences = async (req, res) => {
  try {
    const preferences = await EducationalPreferences.findOne({
      user_id: req.user._id,
    });

    if (!preferences) {
      return res.status(404).json({ message: "ترجیحات تحصیلی یافت نشد" });
    }

    res.status(200).json({
      message: "ترجیحات تحصیلی با موفقیت دریافت شد",
      data: preferences,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "خطا در دریافت ترجیحات تحصیلی", error: error.message });
  }
};

// Create or update educational preferences
const saveEducationalPreferences = async (req, res) => {
  try {
    const {
      preferred_majors,
      preferred_universities,
      preferred_cities,
      selection_reason,
      azad_university_interest,
      study_outside_city,
    } = req.body;

    // Validation
    if (
      !preferred_majors?.first ||
      !preferred_majors?.second ||
      !preferred_majors?.third
    ) {
      return res
        .status(400)
        .json({ message: "تمام رشته های مورد علاقه اجباری است" });
    }

    if (
      !preferred_universities?.first ||
      !preferred_universities?.second ||
      !preferred_universities?.third
    ) {
      return res
        .status(400)
        .json({ message: "تمام دانشگاه های مورد علاقه اجباری است" });
    }

    if (
      !preferred_cities?.first ||
      !preferred_cities?.second ||
      !preferred_cities?.third
    ) {
      return res
        .status(400)
        .json({ message: "تمام شهرهای مورد علاقه اجباری است" });
    }

    if (!selection_reason) {
      return res
        .status(400)
        .json({ message: "علت انتخاب رشته/دانشگاه اجباری است" });
    }

    if (!azad_university_interest) {
      return res
        .status(400)
        .json({ message: "تمایل به تحصیل در دانشگاه آزاد اجباری است" });
    }

    if (!study_outside_city?.willing) {
      return res
        .status(400)
        .json({ message: "تمایل به تحصیل در شهری غیر از شهر خود اجباری است" });
    }

    // Check if preferences already exist
    let preferences = await EducationalPreferences.findOne({
      user_id: req.user._id,
    });

    if (preferences) {
      // Update existing preferences
      preferences = await EducationalPreferences.findOneAndUpdate(
        { user_id: req.user._id },
        {
          preferred_majors,
          preferred_universities,
          preferred_cities,
          selection_reason,
          azad_university_interest,
          study_outside_city,
          updated_at: Date.now(),
        },
        { new: true, runValidators: true }
      );
    } else {
      // Create new preferences
      preferences = new EducationalPreferences({
        user_id: req.user._id,
        preferred_majors,
        preferred_universities,
        preferred_cities,
        selection_reason,
        azad_university_interest,
        study_outside_city,
      });

      await preferences.save();
    }

    res.status(200).json({
      message: "ترجیحات تحصیلی با موفقیت ذخیره شد",
      data: preferences,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "خطا در ذخیره ترجیحات تحصیلی", error: error.message });
  }
};

// Get additional info
const getAdditionalInfo = async (req, res) => {
  try {
    const additionalInfo = await AdditionalInfo.findOne({
      user_id: req.user._id,
    });

    if (!additionalInfo) {
      return res.status(404).json({ message: "اطلاعات تکمیلی یافت نشد" });
    }

    res.status(200).json({
      message: "اطلاعات تکمیلی با موفقیت دریافت شد",
      data: additionalInfo,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "خطا در دریافت اطلاعات تکمیلی", error: error.message });
  }
};

// Create or update additional info
const saveAdditionalInfo = async (req, res) => {
  try {
    const {
      retake_exam_interest,
      job_type_preference,
      diploma_grade,
      career_concern,
    } = req.body;

    // Validation
    if (!retake_exam_interest) {
      return res
        .status(400)
        .json({ message: "تمایل به کنکور مجدد اجباری است" });
    }

    if (!job_type_preference) {
      return res
        .status(400)
        .json({ message: "علاقه به نوع شغل آینده اجباری است" });
    }

    if (diploma_grade && (diploma_grade < 0 || diploma_grade > 20)) {
      return res
        .status(400)
        .json({ message: "معدل دیپلم باید بین 0 تا 20 باشد" });
    }

    // Check if additional info already exists
    let additionalInfo = await AdditionalInfo.findOne({
      user_id: req.user._id,
    });

    if (additionalInfo) {
      // Update existing info
      additionalInfo = await AdditionalInfo.findOneAndUpdate(
        { user_id: req.user._id },
        {
          retake_exam_interest,
          job_type_preference,
          diploma_grade,
          career_concern,
          updated_at: Date.now(),
        },
        { new: true, runValidators: true }
      );
    } else {
      // Create new info
      additionalInfo = new AdditionalInfo({
        user_id: req.user._id,
        retake_exam_interest,
        job_type_preference,
        diploma_grade,
        career_concern,
      });

      await additionalInfo.save();
    }

    res.status(200).json({
      message: "اطلاعات تکمیلی با موفقیت ذخیره شد",
      data: additionalInfo,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "خطا در ذخیره اطلاعات تکمیلی", error: error.message });
  }
};

module.exports = {
  getEducationalPreferences,
  saveEducationalPreferences,
  getAdditionalInfo,
  saveAdditionalInfo,
};
