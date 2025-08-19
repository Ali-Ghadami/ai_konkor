import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const UserProfile = ({ onBack }) => {
  const { user } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
    phone_number: user?.phone_number || "",
    birth_year: user?.birth_year || "",
    grade_level: user?.grade_level || "",
    field_of_study: user?.field_of_study || "",
    quota: user?.quota || "",
    type: user?.type || "",
    rank_quota: user?.rank_quota || "",
    country_rank: user?.country_rank || "",
    school_name: user?.school_name || "",
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    // TODO: Implement save functionality
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      first_name: user?.first_name || "",
      last_name: user?.last_name || "",
      phone_number: user?.phone_number || "",
      birth_year: user?.birth_year || "",
      grade_level: user?.grade_level || "",
      field_of_study: user?.field_of_study || "",
      quota: user?.quota || "",
      type: user?.type || "",
      rank_quota: user?.rank_quota || "",
      country_rank: user?.country_rank || "",
      school_name: user?.school_name || "",
    });
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
      {/* Elegant Background */}
      <div className="absolute inset-0">
        <div className="absolute rounded-full w-96 h-96 top-1/4 left-1/4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 filter blur-3xl animate-pulse"></div>
        <div className="absolute rounded-full bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 filter blur-3xl animate-pulse"></div>
        <div className="absolute w-64 h-64 transform -translate-x-1/2 -translate-y-1/2 rounded-full top-1/2 left-1/2 bg-gradient-to-r from-teal-500/5 to-emerald-500/5 filter blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-4xl px-4 py-12 mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 mb-8 rounded-full shadow-2xl bg-gradient-to-r from-blue-600 to-purple-600">
            <span className="text-3xl">👤</span>
          </div>
          <h1 className="mb-4 text-5xl font-light tracking-wide text-white">
            پروفایل کاربری
          </h1>
          <div className="w-24 h-px mx-auto mb-6 bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
          <p className="text-lg font-light leading-relaxed text-gray-300">
            مشاهده و ویرایش اطلاعات شخصی
          </p>

          {/* Back Button */}
          <button
            onClick={onBack}
            className="px-6 py-2 mt-8 text-gray-300 transition-all duration-300 border rounded-full bg-white/5 border-white/10 hover:bg-white/10 backdrop-blur-sm"
          >
            ← بازگشت
          </button>
        </div>

        {/* Profile Card */}
        <div className="relative">
          <div className="absolute inset-0 border shadow-2xl bg-white/5 backdrop-blur-xl rounded-3xl border-white/10"></div>

          <div className="relative p-8">
            {/* Profile Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-20 h-20 rounded-full shadow-xl bg-gradient-to-r from-blue-600 to-purple-600">
                  <span className="text-3xl text-white">
                    {user?.first_name?.[0]}
                    {user?.last_name?.[0]}
                  </span>
                </div>
                <div>
                  <h2 className="text-2xl font-light text-white">
                    {user?.first_name} {user?.last_name}
                  </h2>
                  <p className="text-gray-400">کاربر سیستم</p>
                </div>
              </div>

              {!isEditing && (
                <button
                  onClick={handleEdit}
                  className="px-6 py-3 text-white transition-all duration-300 transform shadow-lg rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 hover:scale-105"
                >
                  ✏️ ویرایش پروفایل
                </button>
              )}
            </div>

            {/* Profile Information */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* First Name */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  نام
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.first_name}
                    onChange={(e) =>
                      handleInputChange("first_name", e.target.value)
                    }
                    className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                  />
                ) : (
                  <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                    {user?.first_name || "وارد نشده"}
                  </div>
                )}
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  نام خانوادگی
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.last_name}
                    onChange={(e) =>
                      handleInputChange("last_name", e.target.value)
                    }
                    className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                  />
                ) : (
                  <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                    {user?.last_name || "وارد نشده"}
                  </div>
                )}
              </div>

              {/* Phone Number */}
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-gray-300">
                  شماره تلفن
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.phone_number}
                    onChange={(e) =>
                      handleInputChange("phone_number", e.target.value)
                    }
                    className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                  />
                ) : (
                  <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                    {user?.phone_number || "وارد نشده"}
                  </div>
                )}
              </div>

              {/* User ID */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  شناسه کاربری
                </label>
                <div className="w-full px-4 py-3 text-gray-400 border bg-white/5 border-white/10 rounded-xl">
                  #{user?.id || "نامشخص"}
                </div>
              </div>

              {/* Birth Year */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  سال تولد
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.birth_year}
                    onChange={(e) =>
                      handleInputChange("birth_year", e.target.value)
                    }
                    className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                  />
                ) : (
                  <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                    {user?.birth_year || "وارد نشده"}
                  </div>
                )}
              </div>

              {/* Grade Level */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  مقطع تحصیلی
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.grade_level}
                    onChange={(e) =>
                      handleInputChange("grade_level", e.target.value)
                    }
                    className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                  />
                ) : (
                  <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                    {user?.grade_level || "وارد نشده"}
                  </div>
                )}
              </div>

              {/* Field of Study */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  رشته تحصیلی
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.field_of_study}
                    onChange={(e) =>
                      handleInputChange("field_of_study", e.target.value)
                    }
                    className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                  />
                ) : (
                  <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                    {user?.field_of_study || "وارد نشده"}
                  </div>
                )}
              </div>

              {/* Quota */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  سهمیه
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.quota}
                    onChange={(e) => handleInputChange("quota", e.target.value)}
                    className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                  />
                ) : (
                  <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                    {user?.quota || "وارد نشده"}
                  </div>
                )}
              </div>

              {/* Type */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  نوع سهمیه
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.type}
                    onChange={(e) => handleInputChange("type", e.target.value)}
                    className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                  />
                ) : (
                  <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                    {user?.type || "وارد نشده"}
                  </div>
                )}
              </div>

              {/* Rank Quota */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  رتبه در سهمیه
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.rank_quota}
                    onChange={(e) =>
                      handleInputChange("rank_quota", e.target.value)
                    }
                    className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                  />
                ) : (
                  <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                    {user?.rank_quota || "وارد نشده"}
                  </div>
                )}
              </div>

              {/* Country Rank */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  رتبه کشوری
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.country_rank}
                    onChange={(e) =>
                      handleInputChange("country_rank", e.target.value)
                    }
                    className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                  />
                ) : (
                  <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                    {user?.country_rank || "وارد نشده"}
                  </div>
                )}
              </div>

              {/* School Name */}
              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-gray-300">
                  نام مدرسه
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.school_name}
                    onChange={(e) =>
                      handleInputChange("school_name", e.target.value)
                    }
                    className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                  />
                ) : (
                  <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                    {user?.school_name || "وارد نشده"}
                  </div>
                )}
              </div>
            </div>

            {/* Edit Actions */}
            {isEditing && (
              <div className="flex justify-end mt-8 space-x-4">
                <button
                  onClick={handleCancel}
                  className="px-6 py-3 text-gray-300 transition-all duration-300 border border-white/20 rounded-xl hover:bg-white/10"
                >
                  انصراف
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-3 text-white transition-all duration-300 transform shadow-lg rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 hover:scale-105"
                >
                  💾 ذخیره تغییرات
                </button>
              </div>
            )}

            {/* Statistics */}
            <div className="grid gap-4 mt-12 md:grid-cols-3">
              <div className="p-6 text-center border bg-white/5 border-white/10 rounded-2xl">
                <div className="mb-2 text-3xl">📊</div>
                <div className="text-2xl font-bold text-blue-400">1</div>
                <div className="text-sm text-gray-400">تحلیل رتبه</div>
              </div>

              <div className="p-6 text-center border bg-white/5 border-white/10 rounded-2xl">
                <div className="mb-2 text-3xl">🧠</div>
                <div className="text-2xl font-bold text-purple-400">1</div>
                <div className="text-sm text-gray-400">تست شخصیت</div>
              </div>

              <div className="p-6 text-center border bg-white/5 border-white/10 rounded-2xl">
                <div className="mb-2 text-3xl">📈</div>
                <div className="text-2xl font-bold text-green-400">2</div>
                <div className="text-sm text-gray-400">کل فعالیت‌ها</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
