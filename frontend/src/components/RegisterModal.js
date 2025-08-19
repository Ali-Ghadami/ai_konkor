import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const RegisterModal = ({ isOpen, onClose, onSwitchToLogin }) => {
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    birth_year: "",
    grade_level: "",
    field_of_study: "",
    quota: "",
    type: "",
    rank_quota: "",
    country_rank: "",
    phone_number: "",
    password: "",
    address: "",
    school_name: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        login(data.user, data.token);
        onClose();
      } else {
        setError(data.message || "خطا در ثبت‌نام");
      }
    } catch (err) {
      setError("خطا در اتصال به سرور");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 backdrop-blur-lg">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute w-64 h-64 rounded-full top-20 left-20 bg-gradient-to-r from-blue-500/20 to-purple-500/20 filter blur-3xl animate-pulse"></div>
        <div className="absolute rounded-full bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 filter blur-3xl animate-pulse"></div>
        <div className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 filter blur-3xl animate-pulse"></div>
      </div>

      <div className="relative w-full max-w-2xl p-8 mx-4 my-8 border shadow-2xl bg-black/40 backdrop-blur-xl rounded-3xl border-white/20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-light tracking-wide text-white">
            ثبت‌نام
          </h2>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 text-2xl text-gray-400 transition-colors duration-200 rounded-full hover:text-white hover:bg-white/10"
          >
            ×
          </button>
        </div>

        {error && (
          <div className="px-4 py-3 mb-4 text-red-300 border bg-red-500/20 border-red-500/30 rounded-2xl backdrop-blur-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-white">
                نام
              </label>
              <input
                type="text"
                value={formData.first_name}
                onChange={(e) =>
                  setFormData({ ...formData, first_name: e.target.value })
                }
                className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="نام خود را وارد کنید"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-white">
                نام خانوادگی
              </label>
              <input
                type="text"
                value={formData.last_name}
                onChange={(e) =>
                  setFormData({ ...formData, last_name: e.target.value })
                }
                className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="نام خانوادگی خود را وارد کنید"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-white">
                سال تولد
              </label>
              <input
                type="number"
                value={formData.birth_year}
                onChange={(e) =>
                  setFormData({ ...formData, birth_year: e.target.value })
                }
                className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="1385"
                min="1370"
                max="1390"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-white">
                مقطع تحصیلی
              </label>
              <select
                value={formData.grade_level}
                onChange={(e) =>
                  setFormData({ ...formData, grade_level: e.target.value })
                }
                className="w-full px-4 py-3 text-white transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                required
              >
                <option value="" className="bg-gray-800">
                  انتخاب کنید
                </option>
                <option value="هفتم" className="bg-gray-800">
                  هفتم
                </option>
                <option value="هشتم" className="bg-gray-800">
                  هشتم
                </option>
                <option value="نهم" className="bg-gray-800">
                  نهم
                </option>
                <option value="دهم" className="bg-gray-800">
                  دهم
                </option>
                <option value="یازدهم" className="bg-gray-800">
                  یازدهم
                </option>
                <option value="دوازدهم" className="bg-gray-800">
                  دوازدهم
                </option>
                <option value="پشت کنکوری" className="bg-gray-800">
                  پشت کنکوری
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-white">
                رشته تحصیلی
              </label>
              <select
                value={formData.field_of_study}
                onChange={(e) =>
                  setFormData({ ...formData, field_of_study: e.target.value })
                }
                className="w-full px-4 py-3 text-white transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                required
              >
                <option value="" className="bg-gray-800">
                  انتخاب کنید
                </option>
                <option value="ریاضی" className="bg-gray-800">
                  ریاضی
                </option>
                <option value="تجربی" className="bg-gray-800">
                  تجربی
                </option>
                <option value="انسانی" className="bg-gray-800">
                  انسانی
                </option>
              </select>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-white">
                سهمیه
              </label>
              <select
                value={formData.quota}
                onChange={(e) =>
                  setFormData({ ...formData, quota: e.target.value })
                }
                className="w-full px-4 py-3 text-white transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                required
              >
                <option value="" className="bg-gray-800">
                  انتخاب کنید
                </option>
                <option value="منطقه 1" className="bg-gray-800">
                  منطقه 1
                </option>
                <option value="منطقه 2" className="bg-gray-800">
                  منطقه 2
                </option>
                <option value="منطقه 3" className="bg-gray-800">
                  منطقه 3
                </option>
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-white">
                نوع سهمیه
              </label>
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
                className="w-full px-4 py-3 text-white transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                required
              >
                <option value="" className="bg-gray-800">
                  انتخاب کنید
                </option>
                <option value="آزاد" className="bg-gray-800">
                  آزاد
                </option>
                <option value="مناطق" className="bg-gray-800">
                  مناطق
                </option>
                <option value="ایثارگران 25 درصد" className="bg-gray-800">
                  ایثارگران 25 درصد
                </option>
                <option value="ایثارگران 5 درصد" className="bg-gray-800">
                  ایثارگران 5 درصد
                </option>
                <option value="رزمندگان" className="bg-gray-800">
                  رزمندگان
                </option>
                <option value="خانواده شهدا" className="bg-gray-800">
                  خانواده شهدا
                </option>
                <option value="بهیاران" className="bg-gray-800">
                  بهیاران
                </option>
                <option value="مناطق سیل زده" className="bg-gray-800">
                  مناطق سیل زده
                </option>
              </select>
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-white">
              شماره تماس
            </label>
            <input
              type="text"
              value={formData.phone_number}
              onChange={(e) =>
                setFormData({ ...formData, phone_number: e.target.value })
              }
              className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
              placeholder="09123456789"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-white">
                رتبه در سهمیه
              </label>
              <input
                type="number"
                value={formData.rank_quota}
                onChange={(e) =>
                  setFormData({ ...formData, rank_quota: e.target.value })
                }
                className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="مثلاً 1200"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-white">
                رتبه کشوری
              </label>
              <input
                type="number"
                value={formData.country_rank}
                onChange={(e) =>
                  setFormData({ ...formData, country_rank: e.target.value })
                }
                className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                placeholder="مثلاً 3500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-white">
              رمز عبور
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
              placeholder="رمز عبور خود را وارد کنید"
              minLength="6"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-white">
              آدرس (اختیاری)
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
              placeholder="آدرس محل سکونت"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-white">
              نام مدرسه (اختیاری)
            </label>
            <input
              type="text"
              value={formData.school_name}
              onChange={(e) =>
                setFormData({ ...formData, school_name: e.target.value })
              }
              className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 border bg-white/10 border-white/20 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
              placeholder="نام مدرسه"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full py-3 text-lg font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl disabled:opacity-50 disabled:transform-none overflow-hidden"
          >
            {/* Button shine effect */}
            <div className="absolute inset-0 transition-transform duration-1000 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:translate-x-full"></div>

            <div className="relative flex items-center justify-center space-x-3">
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                  <span>در حال ثبت‌نام...</span>
                </>
              ) : (
                <span>ثبت‌نام</span>
              )}
            </div>
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={onSwitchToLogin}
            className="font-medium text-blue-400 transition-colors duration-200 hover:text-blue-300"
          >
            قبلاً ثبت‌نام کرده‌اید؟ وارد شوید
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterModal;
