import React, { useState, useEffect } from "react";

const EducationalPreferences = ({ isEditing, data, onDataChange }) => {
  const [formData, setFormData] = useState({
    preferred_majors: {
      first: "",
      second: "",
      third: "",
    },
    preferred_universities: {
      first: "",
      second: "",
      third: "",
    },
    preferred_cities: {
      first: "",
      second: "",
      third: "",
    },
    selection_reason: "",
    azad_university_interest: "",
    study_outside_city: {
      willing: "",
      reason: "",
    },
  });

  useEffect(() => {
    if (data) {
      setFormData(data);
    }
  }, [data]);

  const handleChange = (field, value, subField = null) => {
    let newData;
    if (subField) {
      newData = {
        ...formData,
        [field]: {
          ...formData[field],
          [subField]: value,
        },
      };
    } else {
      newData = {
        ...formData,
        [field]: value,
      };
    }
    setFormData(newData);
    onDataChange(newData);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <div className="flex items-center justify-center w-8 h-8 mr-3 text-sm font-bold text-white bg-blue-600 rounded-full">
          1
        </div>
        <h3 className="text-xl font-semibold text-white">ترجیحات تحصیلی</h3>
        <span className="mr-2 text-red-400">*</span>
      </div>

      {/* Preferred Majors */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-300">
          3 رشته مورد علاقه (به ترتیب اولویت) *
        </label>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block mb-1 text-xs text-gray-400">رشته اول</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.preferred_majors.first}
                onChange={(e) =>
                  handleChange("preferred_majors", e.target.value, "first")
                }
                className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="مثال: مهندسی کامپیوتر"
              />
            ) : (
              <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                {formData.preferred_majors.first || "وارد نشده"}
              </div>
            )}
          </div>
          <div>
            <label className="block mb-1 text-xs text-gray-400">رشته دوم</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.preferred_majors.second}
                onChange={(e) =>
                  handleChange("preferred_majors", e.target.value, "second")
                }
                className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="مثال: مهندسی صنایع"
              />
            ) : (
              <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                {formData.preferred_majors.second || "وارد نشده"}
              </div>
            )}
          </div>
          <div>
            <label className="block mb-1 text-xs text-gray-400">رشته سوم</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.preferred_majors.third}
                onChange={(e) =>
                  handleChange("preferred_majors", e.target.value, "third")
                }
                className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="مثال: مهندسی برق"
              />
            ) : (
              <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                {formData.preferred_majors.third || "وارد نشده"}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Preferred Universities */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-300">
          3 دانشگاه مورد علاقه (به ترتیب اولویت) *
        </label>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block mb-1 text-xs text-gray-400">
              دانشگاه اول
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.preferred_universities.first}
                onChange={(e) =>
                  handleChange(
                    "preferred_universities",
                    e.target.value,
                    "first"
                  )
                }
                className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="مثال: دانشگاه تهران"
              />
            ) : (
              <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                {formData.preferred_universities.first || "وارد نشده"}
              </div>
            )}
          </div>
          <div>
            <label className="block mb-1 text-xs text-gray-400">
              دانشگاه دوم
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.preferred_universities.second}
                onChange={(e) =>
                  handleChange(
                    "preferred_universities",
                    e.target.value,
                    "second"
                  )
                }
                className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="مثال: دانشگاه شریف"
              />
            ) : (
              <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                {formData.preferred_universities.second || "وارد نشده"}
              </div>
            )}
          </div>
          <div>
            <label className="block mb-1 text-xs text-gray-400">
              دانشگاه سوم
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.preferred_universities.third}
                onChange={(e) =>
                  handleChange(
                    "preferred_universities",
                    e.target.value,
                    "third"
                  )
                }
                className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="مثال: دانشگاه امیرکبیر"
              />
            ) : (
              <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                {formData.preferred_universities.third || "وارد نشده"}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Preferred Cities */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-300">
          3 شهر مورد علاقه برای تحصیل (به ترتیب اولویت) *
        </label>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block mb-1 text-xs text-gray-400">شهر اول</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.preferred_cities.first}
                onChange={(e) =>
                  handleChange("preferred_cities", e.target.value, "first")
                }
                className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="مثال: تهران"
              />
            ) : (
              <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                {formData.preferred_cities.first || "وارد نشده"}
              </div>
            )}
          </div>
          <div>
            <label className="block mb-1 text-xs text-gray-400">شهر دوم</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.preferred_cities.second}
                onChange={(e) =>
                  handleChange("preferred_cities", e.target.value, "second")
                }
                className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="مثال: اصفهان"
              />
            ) : (
              <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                {formData.preferred_cities.second || "وارد نشده"}
              </div>
            )}
          </div>
          <div>
            <label className="block mb-1 text-xs text-gray-400">شهر سوم</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.preferred_cities.third}
                onChange={(e) =>
                  handleChange("preferred_cities", e.target.value, "third")
                }
                className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="مثال: شیراز"
              />
            ) : (
              <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                {formData.preferred_cities.third || "وارد نشده"}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Selection Reason */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          علت انتخاب رشته/دانشگاه (انگیزه اصلی شما چیست؟) *
        </label>
        {isEditing ? (
          <textarea
            value={formData.selection_reason}
            onChange={(e) => handleChange("selection_reason", e.target.value)}
            className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
            rows="4"
            placeholder="علاقه شخصی، بازار کار، درآمد، وضعیت شغلی، تطبیق با استعداد و..."
          />
        ) : (
          <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl min-h-[100px]">
            {formData.selection_reason || "وارد نشده"}
          </div>
        )}
      </div>

      {/* Azad University Interest */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          تمایل به تحصیل در دانشگاه آزاد *
        </label>
        {isEditing ? (
          <select
            value={formData.azad_university_interest}
            onChange={(e) =>
              handleChange("azad_university_interest", e.target.value)
            }
            className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
          >
            <option value="">انتخاب کنید</option>
            <option value="بله">بله</option>
            <option value="خیر">خیر</option>
            <option value="فقط در صورت عدم قبولی دانشگاه دولتی">
              فقط در صورت عدم قبولی دانشگاه دولتی
            </option>
          </select>
        ) : (
          <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
            {formData.azad_university_interest || "وارد نشده"}
          </div>
        )}
      </div>

      {/* Study Outside City */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-300">
          تحصیل در شهری غیر از شهر خود *
        </label>
        {isEditing ? (
          <div className="space-y-3">
            <select
              value={formData.study_outside_city.willing}
              onChange={(e) =>
                handleChange("study_outside_city", e.target.value, "willing")
              }
              className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
            >
              <option value="">انتخاب کنید</option>
              <option value="بله">بله</option>
              <option value="خیر">خیر</option>
            </select>
            {formData.study_outside_city.willing === "بله" && (
              <input
                type="text"
                value={formData.study_outside_city.reason}
                onChange={(e) =>
                  handleChange("study_outside_city", e.target.value, "reason")
                }
                className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="دلیل (دانشگاه، رشته، مسافت و...)"
              />
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
              {formData.study_outside_city.willing || "وارد نشده"}
            </div>
            {formData.study_outside_city.willing === "بله" &&
              formData.study_outside_city.reason && (
                <div className="w-full px-4 py-3 text-gray-300 border bg-white/5 border-white/10 rounded-xl">
                  <span className="text-xs text-gray-400">دلیل: </span>
                  {formData.study_outside_city.reason}
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EducationalPreferences;
