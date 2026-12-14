import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import EducationalPreferences from "./EducationalPreferences";
import AdditionalInfo from "./AdditionalInfo";

const UserProfile = ({ onBack }) => {
  const { login } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [educationalPreferencesData, setEducationalPreferencesData] =
    useState(null);
  const [additionalInfoData, setAdditionalInfoData] = useState(null);
  const [editData, setEditData] = useState({
    first_name: "",
    last_name: "",
    birth_year: "",
    grade_level: "",
    field_of_study: "",
    quota: "",
    type: "",
    rank_quota: "",
    country_rank: "",
    school_name: "",
    address: "",
  });
  const [editEducationalPreferences, setEditEducationalPreferences] =
    useState(null);
  const [editAdditionalInfo, setEditAdditionalInfo] = useState(null);

  // Fetch profile data from backend
  useEffect(() => {
    fetchProfile();
    fetchEducationalPreferences();
    fetchAdditionalInfo();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/auth/profile", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (response.ok) {
        setProfileData(data.user);
        setEditData({
          first_name: data.user.first_name || "",
          last_name: data.user.last_name || "",
          birth_year: data.user.birth_year || "",
          grade_level: data.user.grade_level || "",
          field_of_study: data.user.field_of_study || "",
          quota: data.user.quota || "",
          type: data.user.type || "",
          rank_quota: data.user.rank_quota || "",
          country_rank: data.user.country_rank || "",
          school_name: data.user.school_name || "",
          address: data.user.address || "",
        });
      } else {
        console.error("Error fetching profile:", data.message);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEducationalPreferences = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/user-preferences/educational-preferences",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setEducationalPreferencesData(data.data);
        setEditEducationalPreferences(data.data);
      } else if (response.status !== 404) {
        console.error("Error fetching educational preferences:", data.message);
      }
    } catch (error) {
      console.error("Error fetching educational preferences:", error);
    }
  };

  const fetchAdditionalInfo = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/user-preferences/additional-info",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAdditionalInfoData(data.data);
        setEditAdditionalInfo(data.data);
      } else if (response.status !== 404) {
        console.error("Error fetching additional info:", data.message);
      }
    } catch (error) {
      console.error("Error fetching additional info:", error);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      // Save profile data
      const profileResponse = await fetch(
        "http://localhost:5000/api/auth/profile",
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editData),
        }
      );

      const profileData = await profileResponse.json();

      if (profileResponse.ok) {
        setProfileData(profileData.user);
        login(profileData.user, token);
      } else {
        throw new Error("Profile update failed: " + profileData.message);
      }

      // Save educational preferences if they exist
      if (editEducationalPreferences) {
        const eduResponse = await fetch(
          "http://localhost:5000/api/user-preferences/educational-preferences",
          {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(editEducationalPreferences),
          }
        );

        const eduData = await eduResponse.json();

        if (eduResponse.ok) {
          setEducationalPreferencesData(eduData.data);
        } else {
          console.error(
            "Educational preferences update failed:",
            eduData.message
          );
        }
      }

      // Save additional info if it exists
      if (editAdditionalInfo) {
        const additionalResponse = await fetch(
          "http://localhost:5000/api/user-preferences/additional-info",
          {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(editAdditionalInfo),
          }
        );

        const additionalData = await additionalResponse.json();

        if (additionalResponse.ok) {
          setAdditionalInfoData(additionalData.data);
        } else {
          console.error(
            "Additional info update failed:",
            additionalData.message
          );
        }
      }

      setIsEditing(false);
      alert("تمام اطلاعات با موفقیت به‌روزرسانی شد");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("خطا در به‌روزرسانی: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (profileData) {
      setEditData({
        first_name: profileData.first_name || "",
        last_name: profileData.last_name || "",
        birth_year: profileData.birth_year || "",
        grade_level: profileData.grade_level || "",
        field_of_study: profileData.field_of_study || "",
        quota: profileData.quota || "",
        type: profileData.type || "",
        rank_quota: profileData.rank_quota || "",
        country_rank: profileData.country_rank || "",
        school_name: profileData.school_name || "",
        address: profileData.address || "",
      });
    }
    setEditEducationalPreferences(educationalPreferencesData);
    setEditAdditionalInfo(additionalInfoData);
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEducationalPreferencesChange = (data) => {
    setEditEducationalPreferences(data);
  };

  const handleAdditionalInfoChange = (data) => {
    setEditAdditionalInfo(data);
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

        {/* Loading State */}
        {loading && (
          <div className="text-center">
            <div className="inline-block w-8 h-8 border-4 border-gray-300 rounded-full animate-spin border-t-blue-600"></div>
            <p className="mt-4 text-gray-300">در حال بارگذاری...</p>
          </div>
        )}

        {/* Profile Card */}
        {!loading && profileData && (
          <div className="relative">
            <div className="absolute inset-0 border shadow-2xl bg-white/5 backdrop-blur-xl rounded-3xl border-white/10"></div>

            <div className="relative p-8">
              {/* Profile Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full shadow-xl bg-gradient-to-r from-blue-600 to-purple-600">
                    <span className="text-3xl text-white">
                      {profileData?.first_name?.[0]}
                      {profileData?.last_name?.[0]}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-light text-white">
                      {profileData?.first_name} {profileData?.last_name}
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
                      {profileData?.first_name || "وارد نشده"}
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
                      {profileData?.last_name || "وارد نشده"}
                    </div>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300">
                    شماره تلفن
                  </label>
                  <div className="w-full px-4 py-3 text-gray-400 border bg-white/5 border-white/10 rounded-xl">
                    {profileData?.phone_number || "وارد نشده"}
                  </div>
                </div>

                {/* User ID */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    شناسه کاربری
                  </label>
                  <div className="w-full px-4 py-3 text-gray-400 border bg-white/5 border-white/10 rounded-xl">
                    #{profileData?.id || "نامشخص"}
                  </div>
                </div>

                {/* Birth Year */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    سال تولد
                  </label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={editData.birth_year}
                      onChange={(e) =>
                        handleInputChange("birth_year", e.target.value)
                      }
                      className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                    />
                  ) : (
                    <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                      {profileData?.birth_year || "وارد نشده"}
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
                      {profileData?.grade_level || "وارد نشده"}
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
                      {profileData?.field_of_study || "وارد نشده"}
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
                      onChange={(e) =>
                        handleInputChange("quota", e.target.value)
                      }
                      className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                    />
                  ) : (
                    <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                      {profileData?.quota || "وارد نشده"}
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
                      onChange={(e) =>
                        handleInputChange("type", e.target.value)
                      }
                      className="w-full px-4 py-3 text-white border bg-white/10 border-white/20 rounded-xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                    />
                  ) : (
                    <div className="w-full px-4 py-3 text-white border bg-white/5 border-white/10 rounded-xl">
                      {profileData?.type || "وارد نشده"}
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
                      {profileData?.rank_quota || "وارد نشده"}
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
                      {profileData?.country_rank || "وارد نشده"}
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
                      {profileData?.school_name || "وارد نشده"}
                    </div>
                  )}
                </div>
              </div>

              {/* Educational Preferences Section */}
              <div className="mt-12 p-6 border bg-white/5 border-white/10 rounded-2xl">
                <EducationalPreferences
                  isEditing={isEditing}
                  data={editEducationalPreferences}
                  onDataChange={handleEducationalPreferencesChange}
                />
              </div>

              {/* Additional Info Section */}
              <div className="mt-8 p-6 border bg-white/5 border-white/10 rounded-2xl">
                <AdditionalInfo
                  isEditing={isEditing}
                  data={editAdditionalInfo}
                  onDataChange={handleAdditionalInfoChange}
                />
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
        )}
      </div>
    </div>
  );
};

export default UserProfile;
