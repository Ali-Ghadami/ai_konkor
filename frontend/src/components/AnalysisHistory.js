import React, { useState, useEffect } from "react";

const AnalysisHistory = ({ onBack }) => {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    university: "",
    major: "",
  });

  // Fetch analyses from API
  useEffect(() => {
    fetchAnalyses();
  }, []);

  const fetchAnalyses = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/ai/analyses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("Fetching analyses...");
      if (response.ok) {
        const data = await response.json();
        console.log("Fetched analyses:", data);
        setAnalyses(data.analyses || data || []);
      } else {
        setError("خطا در دریافت تاریخچه تحلیل‌ها");
      }
    } catch (err) {
      setError("خطا در اتصال به سرور");
    } finally {
      setLoading(false);
    }
  };

  // Extract all data from analyses for table display
  const extractTableData = () => {
    const tableData = [];

    analyses.forEach((analysis, analysisIndex) => {
      // Get predictions from the actual API structure
      const predictions = analysis.ai_result_json?.predictions || [];

      predictions.forEach((prediction, predIndex) => {
        tableData.push({
          id: `${analysis._id || analysisIndex}-pred-${predIndex}`,
          type: "پیش‌بینی",
          name: prediction.رشته || "نامشخص",
          category: prediction.دانشگاه || "نامشخص",
          probability: prediction.احتمال_قبولی || 0,
          rank: analysis.submitted_rank || "نامشخص",
          date: new Date(analysis.created_at || Date.now()).toLocaleDateString(
            "fa-IR"
          ),
          analysisId: analysis._id || analysisIndex,
          combination: prediction.ترکیب || "نامشخص",
        });
      });
    });

    return tableData;
  };

  // Filter table data
  const filteredData = extractTableData().filter((item) => {
    const universityMatch =
      !filters.university || item.category.includes(filters.university);

    const majorMatch = !filters.major || item.name.includes(filters.major);

    return universityMatch && majorMatch;
  });

  // Delete analysis
  const deleteAnalysis = async (analysisId) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `http://localhost:5000/api/ai/analyses/${analysisId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        // Refresh the data
        fetchAnalyses();
      } else {
        setError("خطا در حذف تحلیل");
      }
    } catch (err) {
      setError("خطا در اتصال به سرور");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 border-4 border-blue-400 rounded-full border-t-transparent animate-spin"></div>
          <p className="text-xl text-white">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
      {/* Elegant Background */}
      <div className="absolute inset-0">
        <div className="absolute w-64 h-64 rounded-full top-20 left-20 bg-gradient-to-r from-blue-500/10 to-purple-500/10 filter blur-3xl animate-pulse"></div>
        <div className="absolute rounded-full bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 filter blur-3xl animate-pulse"></div>
        <div className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-teal-500/5 to-cyan-500/5 filter blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 px-4 py-12 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full shadow-2xl bg-gradient-to-r from-purple-600 to-blue-600">
            <span className="text-2xl">📊</span>
          </div>
          <h1 className="mb-4 text-4xl font-light tracking-wide text-white">
            تاریخچه تحلیل‌ها
          </h1>
          <div className="w-24 h-px mx-auto mb-6 bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
          <button
            onClick={onBack}
            className="px-6 py-2 text-gray-300 transition-all duration-300 border rounded-full bg-white/5 border-white/10 hover:bg-white/10 backdrop-blur-sm"
          >
            ← بازگشت
          </button>
        </div>

        {error && (
          <div className="p-4 mb-8 text-center border bg-red-500/10 border-red-500/20 rounded-2xl backdrop-blur-sm">
            <p className="text-red-300">{error}</p>
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-6 mb-16 md:grid-cols-3">
          <div className="relative">
            <div className="absolute inset-0 border bg-white/5 backdrop-blur-xl rounded-3xl border-white/10"></div>
            <div className="relative p-8 text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-blue-500/20">
                <span className="text-2xl text-blue-400">📈</span>
              </div>
              <div className="mb-2 text-3xl font-light text-white">
                {analyses.length}
              </div>
              <div className="text-gray-400">کل تحلیل‌ها</div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 border bg-white/5 backdrop-blur-xl rounded-3xl border-white/10"></div>
            <div className="relative p-8 text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-purple-500/20">
                <span className="text-2xl text-purple-400">🎯</span>
              </div>
              <div className="mb-2 text-3xl font-light text-white">
                {filteredData.length}
              </div>
              <div className="text-gray-400">پیش‌بینی‌های فیلتر شده</div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 border bg-white/5 backdrop-blur-xl rounded-3xl border-white/10"></div>
            <div className="relative p-8 text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-green-500/20">
                <span className="text-2xl text-green-400">📚</span>
              </div>
              <div className="mb-2 text-3xl font-light text-white">
                {analyses.length > 0
                  ? Math.round(
                      analyses[0]?.ai_result_json?.statistics
                        ?.average_probability || 0
                    )
                  : 0}
                %
              </div>
              <div className="text-gray-400">میانگین احتمال</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-12">
          <div className="relative">
            <div className="absolute inset-0 border bg-white/5 backdrop-blur-xl rounded-3xl border-white/10"></div>
            <div className="relative p-8">
              <h3 className="mb-6 text-xl font-medium text-white">فیلترها</h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block mb-2 text-sm text-gray-400">
                    جستجوی دانشگاه
                  </label>
                  <input
                    type="text"
                    value={filters.university}
                    onChange={(e) =>
                      setFilters({ ...filters, university: e.target.value })
                    }
                    className="w-full px-4 py-3 text-white placeholder-gray-400 border bg-white/5 border-white/10 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                    placeholder="نام دانشگاه یا استان..."
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm text-gray-400">
                    جستجوی رشته
                  </label>
                  <input
                    type="text"
                    value={filters.major}
                    onChange={(e) =>
                      setFilters({ ...filters, major: e.target.value })
                    }
                    className="w-full px-4 py-3 text-white placeholder-gray-400 border bg-white/5 border-white/10 rounded-2xl focus:border-purple-400/50 focus:outline-none focus:ring-2 focus:ring-purple-400/20 backdrop-blur-sm"
                    placeholder="نام رشته (مثل: مهندسی کامپیوتر)..."
                  />
                </div>
              </div>
              {(filters.university || filters.major) && (
                <button
                  onClick={() => setFilters({ university: "", major: "" })}
                  className="px-4 py-2 mt-4 text-sm text-gray-300 transition-all duration-300 border rounded-full bg-white/5 border-white/10 hover:bg-white/10 backdrop-blur-sm"
                >
                  پاک کردن فیلترها
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="relative">
          <div className="absolute inset-0 border bg-white/5 backdrop-blur-xl rounded-3xl border-white/10"></div>
          <div className="relative overflow-hidden rounded-3xl">
            <div className="px-8 py-6 border-b bg-gradient-to-r from-purple-600/20 to-blue-700/20 border-white/10">
              <h3 className="flex items-center text-xl font-medium text-white">
                <span className="mr-3 text-2xl">📋</span>
                جدول پیش‌بینی‌ها
              </h3>
              <p className="mt-1 text-sm text-purple-200">
                {filteredData.length} پیش‌بینی یافت شد
              </p>
            </div>

            <div className="overflow-x-auto">
              {filteredData.length > 0 ? (
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-6 py-4 text-sm font-medium text-right text-gray-300 border-b border-white/10">
                        رشته
                      </th>
                      <th className="px-6 py-4 text-sm font-medium text-right text-gray-300 border-b border-white/10">
                        دانشگاه
                      </th>
                      <th className="px-6 py-4 text-sm font-medium text-right text-gray-300 border-b border-white/10">
                        احتمال قبولی (%)
                      </th>
                      <th className="px-6 py-4 text-sm font-medium text-right text-gray-300 border-b border-white/10">
                        رتبه ارسالی
                      </th>
                      <th className="px-6 py-4 text-sm font-medium text-right text-gray-300 border-b border-white/10">
                        تاریخ تحلیل
                      </th>
                      <th className="px-6 py-4 text-sm font-medium text-right text-gray-300 border-b border-white/10">
                        عملیات
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((item, index) => (
                      <tr
                        key={item.id}
                        className="transition-colors duration-200 hover:bg-white/5"
                      >
                        <td className="px-6 py-4 text-white border-b border-white/5">
                          <div className="flex items-center">
                            <span className="mr-2 text-lg">📚</span>
                            {item.name}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-300 border-b border-white/5">
                          <div className="flex items-center">
                            <span className="mr-2 text-lg">🏛️</span>
                            {item.category}
                          </div>
                        </td>
                        <td className="px-6 py-4 border-b border-white/5">
                          <div
                            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                              item.probability >= 90
                                ? "bg-green-500/20 text-green-300"
                                : item.probability >= 70
                                ? "bg-blue-500/20 text-blue-300"
                                : item.probability >= 50
                                ? "bg-yellow-500/20 text-yellow-300"
                                : "bg-red-500/20 text-red-300"
                            }`}
                          >
                            {item.probability}%
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-300 border-b border-white/5">
                          <span className="inline-flex items-center px-2 py-1 text-sm text-purple-300 rounded-full bg-purple-500/20">
                            {item.rank}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-300 border-b border-white/5">
                          {item.date}
                        </td>
                        <td className="px-6 py-4 border-b border-white/5">
                          <button
                            onClick={() => deleteAnalysis(item.analysisId)}
                            className="px-3 py-1 text-sm text-red-300 transition-all duration-200 rounded-full bg-red-500/20 hover:bg-red-500/30"
                          >
                            🗑️ حذف
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="py-16 text-center">
                  <div className="mb-4 text-4xl">📭</div>
                  <p className="mb-2 text-lg text-gray-400">
                    هیچ تحلیلی یافت نشد
                  </p>
                  <p className="text-sm text-gray-500">
                    {analyses.length === 0
                      ? "هنوز هیچ تحلیلی انجام نداده‌اید"
                      : "فیلترهای اعمال شده هیچ نتیجه‌ای نداشت"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Export Options */}
        {filteredData.length > 0 && (
          <div className="mt-12">
            <div className="relative">
              <div className="absolute inset-0 border bg-gradient-to-r from-blue-600/10 to-purple-600/10 backdrop-blur-xl rounded-3xl border-white/10"></div>
              <div className="relative p-8 text-center">
                <h3 className="mb-4 text-xl font-light text-white">
                  گزارش‌گیری
                </h3>
                <div className="flex flex-wrap justify-center gap-4">
                  <button className="px-6 py-3 text-gray-300 transition-all duration-300 border rounded-full bg-white/5 border-white/10 hover:bg-white/10 backdrop-blur-sm">
                    📊 خروجی Excel
                  </button>
                  <button className="px-6 py-3 text-gray-300 transition-all duration-300 border rounded-full bg-white/5 border-white/10 hover:bg-white/10 backdrop-blur-sm">
                    📄 خروجی PDF
                  </button>
                  <button className="px-6 py-3 text-gray-300 transition-all duration-300 border rounded-full bg-white/5 border-white/10 hover:bg-white/10 backdrop-blur-sm">
                    📤 اشتراک‌گذاری
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisHistory;
