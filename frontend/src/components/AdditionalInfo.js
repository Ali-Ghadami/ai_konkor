import React, { useState, useEffect } from "react";

const AdditionalInfo = ({ isEditing, data, onDataChange }) => {
  const [formData, setFormData] = useState({
    retake_exam_interest: "",
    job_type_preference: "",
    diploma_grade: "",
    career_concern: "",
  });

  useEffect(() => {
    if (data) {
      setFormData(data);
    }
  }, [data]);

  const handleChange = (field, value) => {
    const newData = {
      ...formData,
      [field]: value,
    };
    setFormData(newData);
    onDataChange(newData);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-600 text-white text-sm font-bold mr-3">
          2
        </div>
        <h3 className="text-xl font-semibold text-white">سوالات تکمیلی</h3>
        <span className="text-orange-400 mr-2 text-sm">(نیمه‌اجباری)</span>
      </div>

      {/* Retake Exam Interest */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          در صورت عدم قبولی، تمایل به کنکور مجدد *
        </label>
        {isEditing ? (
          <select
            value={formData.retake_exam_interest}
            onChange={(e) =>
              handleChange("retake_exam_interest", e.target.value)
            }
            className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
          >
            <option value="">انتخاب کنید</option>
            <option value="بله">بله</option>
            <option value="خیر">خیر</option>
            <option value="مطمئن نیستم">مطمئن نیستم</option>
          </select>
        ) : (
          <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
            {formData.retake_exam_interest || "وارد نشده"}
          </div>
        )}
      </div>

      {/* Job Type Preference */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          علاقه به نوع شغل آینده *
        </label>
        {isEditing ? (
          <select
            value={formData.job_type_preference}
            onChange={(e) =>
              handleChange("job_type_preference", e.target.value)
            }
            className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
          >
            <option value="">انتخاب کنید</option>
            <option value="دولتی">دولتی</option>
            <option value="کار آزاد">کار آزاد</option>
            <option value="هر دو">هر دو</option>
            <option value="هنوز تصمیم ندارم">هنوز تصمیم ندارم</option>
          </select>
        ) : (
          <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
            {formData.job_type_preference || "وارد نشده"}
          </div>
        )}
      </div>

      {/* Diploma Grade */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          معدل دیپلم
          <span className="text-gray-400 text-sm mr-2">
            (اختیاری، اما برای تحلیل دقیق‌تر)
          </span>
        </label>
        {isEditing ? (
          <input
            type="number"
            min="0"
            max="20"
            step="0.01"
            value={formData.diploma_grade}
            onChange={(e) => handleChange("diploma_grade", e.target.value)}
            className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
            placeholder="مثال: 18.50"
          />
        ) : (
          <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
            {formData.diploma_grade
              ? `${formData.diploma_grade} از 20`
              : "وارد نشده"}
          </div>
        )}
      </div>

      {/* Career Concern */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          بزرگترین دغدغه شما درباره آینده شغلی چیست؟
          <span className="text-gray-400 text-sm mr-2">(اختیاری)</span>
        </label>
        {isEditing ? (
          <textarea
            value={formData.career_concern}
            onChange={(e) => handleChange("career_concern", e.target.value)}
            className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
            rows="4"
            placeholder="مثال: نگرانی از بیکاری، کیفیت زندگی، درآمد مناسب، توازن کار و زندگی و..."
          />
        ) : (
          <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl min-h-[100px]">
            {formData.career_concern || "وارد نشده"}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdditionalInfo;
