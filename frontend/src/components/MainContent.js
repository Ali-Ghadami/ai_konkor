import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import AnalysisResults from "./AnalysisHistory";
import AnalysisHistory from "./AnalysisHistory";

// CSS Animation for the 3D grid effect
const gridAnimation = `
  @keyframes float {
    0%, 100% { transform: perspective(1000px) rotateX(60deg) translateY(0px); }
    50% { transform: perspective(1000px) rotateX(60deg) translateY(-20px); }
  }
`;

const MainContent = () => {
  const { isAuthenticated } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    rank: "",
  });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [hasCompletedAnalysis, setHasCompletedAnalysis] = useState(false);
  const [previousAnalysis, setPreviousAnalysis] = useState(null);
  const [checkingAnalysis, setCheckingAnalysis] = useState(true);

  // Check if user has already completed an analysis
  React.useEffect(() => {
    if (isAuthenticated) {
      checkPreviousAnalysis();
    } else {
      setCheckingAnalysis(false);
    }
  }, [isAuthenticated]);

  const checkPreviousAnalysis = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/ai/analyses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.analyses && data.analyses.length > 0) {
          setHasCompletedAnalysis(true);
          setPreviousAnalysis(data.analyses[0]); // Get the latest analysis
        }
      }
    } catch (err) {
      console.log("Error checking previous analysis:", err);
    } finally {
      setCheckingAnalysis(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      setError("لطفاً ابتدا وارد حساب کاربری خود شوید");
      return;
    }

    if (hasCompletedAnalysis) {
      setError(
        "شما قبلاً تحلیل رتبه انجام داده‌اید. هر کاربر فقط یک بار می‌تواند تحلیل کند."
      );
      return;
    }

    if (!formData.rank) {
      setError("لطفاً رتبه در سهمیه خود را وارد کنید");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      console.log("Sending request with data:", {
        rotbe: parseInt(formData.rank),
        threshold: 0.5,
      });

      const response = await fetch("http://localhost:5000/api/ai/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          rotbe: parseInt(formData.rank),
          threshold: 0.5,
        }),
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", response.headers);

      const data = await response.json();
      console.log("Received data:", data);

      if (response.ok) {
        const analysisData =
          data.analysis || data.data || data.result || data.aiResult;
        console.log("Analysis data to display:", analysisData);
        setResults(analysisData);
        setError("");
        // Mark analysis as completed for this user
        setHasCompletedAnalysis(true);
        setPreviousAnalysis(data);
      } else {
        console.error("Error response:", data);
        setError(data.message || data.error || "خطا در تحلیل رتبه");
      }
    } catch (err) {
      setError("خطا در اتصال به سرور");
    } finally {
      setLoading(false);
    }
  };

  const handleNewAnalysis = () => {
    setResults(null);
    setFormData({ rank: "" });
    setError("");
    setShowHistory(false);
  };

  const handleShowHistory = () => {
    setShowHistory(true);
  };

  const handleBackFromHistory = () => {
    setShowHistory(false);
  };

  // Show Analysis History
  if (showHistory) {
    return <AnalysisHistory onBack={handleBackFromHistory} />;
  }

  // Show loading while checking for previous analysis
  if (checkingAnalysis) {
    return (
      <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-black">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 border-4 border-blue-400 rounded-full border-t-transparent animate-spin"></div>
          <p className="text-xl text-white">در حال بررسی...</p>
        </div>
      </div>
    );
  }

  // Show previous analysis if user has already completed one
  if (hasCompletedAnalysis && previousAnalysis) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-black">
        {/* Spline 3D Background */}
        <div className="absolute inset-0">
          <iframe
            src="https://my.spline.design/untitled-51c3b3a6e6b23d1adf6b13e36ab7f6e5/"
            className="w-full h-full border-0"
            style={{
              pointerEvents: "none",
              zIndex: 1,
            }}
            title="Spline 3D Background"
          />
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
            style={{ zIndex: 2 }}
          ></div>
        </div>

        {/* Main Content */}
        <div
          className="relative flex items-center justify-center min-h-screen px-4 py-12"
          style={{ zIndex: 10 }}
        >
          <div className="w-full max-w-2xl">
            <div className="mb-16 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 mb-8 rounded-full shadow-2xl bg-gradient-to-r from-green-600 to-emerald-600">
                <span className="text-3xl">✓</span>
              </div>
              <h1 className="mb-4 text-5xl font-light tracking-wide text-white">
                تحلیل تکمیل شده
              </h1>
              <div className="w-24 h-px mx-auto mb-6 bg-gradient-to-r from-transparent via-green-400 to-transparent"></div>
              <p className="text-lg font-light leading-relaxed text-gray-300">
                شما قبلاً تحلیل رتبه انجام داده‌اید. هر کاربر فقط یک بار
                می‌تواند تحلیل رتبه انجام دهد.
              </p>
            </div>

            {/* Previous Analysis Results */}
            <div className="p-8 mb-8 border shadow-2xl bg-white/5 backdrop-blur-md rounded-2xl border-white/10">
              <h3 className="mb-6 text-2xl font-light text-white">
                نتایج تحلیل قبلی شما:
              </h3>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg bg-white/10 border-white/20">
                  <p className="mb-2 text-blue-300">
                    <strong>رتبه ورودی:</strong>{" "}
                    {previousAnalysis.rotbe || "نامشخص"}
                  </p>
                  <p className="mb-2 text-purple-300">
                    <strong>تاریخ تحلیل:</strong>{" "}
                    {new Date(previousAnalysis.created_at).toLocaleDateString(
                      "fa-IR"
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center gap-4">
              <button
                onClick={handleShowHistory}
                className="px-8 py-4 text-white transition-all duration-300 transform rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 hover:shadow-2xl"
              >
                مشاهده تاریخچه تحلیل‌ها
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (results) {
    return (
      <AnalysisResults
        results={results}
        rank={formData.rank}
        onNewAnalysis={handleNewAnalysis}
      />
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Inject CSS Animation */}
      <style dangerouslySetInnerHTML={{ __html: gridAnimation }} />

      {/* Spline 3D Background */}
      <div className="absolute inset-0">
        {/* Spline Canvas Embed */}
        <iframe
          src="https://my.spline.design/untitled-51c3b3a6e6b23d1adf6b13e36ab7f6e5/"
          className="w-full h-full border-0"
          style={{
            pointerEvents: "none",
            zIndex: 1,
          }}
          title="Spline 3D Background"
        />

        {/* Overlay for better text readability */}
        <div
          className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"
          style={{ zIndex: 2 }}
        ></div>

        {/* Alternative: CSS-only 3D-like background if Spline fails */}
        <div className="absolute inset-0" style={{ zIndex: 0 }}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-teal-900/20"></div>
          <div className="absolute w-full h-full opacity-30">
            {/* 3D Grid Effect */}
            <div
              className="w-full h-full"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                  linear-gradient(rgba(147, 51, 234, 0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(147, 51, 234, 0.1) 1px, transparent 1px)
                `,
                backgroundSize:
                  "100px 100px, 100px 100px, 20px 20px, 20px 20px",
                animation: "float 20s ease-in-out infinite",
                transform: "perspective(1000px) rotateX(60deg)",
              }}
            ></div>
          </div>

          {/* Floating 3D Elements */}
          <div
            className="absolute w-32 h-32 rounded-full top-20 left-20 bg-gradient-to-r from-blue-500/20 to-purple-500/20 filter blur-xl animate-pulse"
            style={{ transform: "translateZ(100px)" }}
          ></div>
          <div
            className="absolute w-40 h-40 rounded-full bottom-20 right-20 bg-gradient-to-r from-purple-500/20 to-pink-500/20 filter blur-xl animate-pulse"
            style={{ transform: "translateZ(150px)", animationDelay: "2s" }}
          ></div>
          <div
            className="absolute w-48 h-48 rounded-full top-1/2 left-1/2 bg-gradient-to-r from-teal-500/15 to-cyan-500/15 filter blur-xl animate-pulse"
            style={{
              transform: "translate(-50%, -50%) translateZ(200px)",
              animationDelay: "4s",
            }}
          ></div>
        </div>
      </div>

      {/* Main Content */}
      <div
        className="relative flex items-center justify-center min-h-screen px-4 py-12"
        style={{ zIndex: 10 }}
      >
        <div className="w-full max-w-lg">
          {/* Minimalist Header */}
          <div className="mb-16 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-8 transition-transform duration-500 transform rounded-full shadow-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-110">
              <span className="text-3xl">🎯</span>
            </div>

            <h1 className="mb-4 text-5xl font-light tracking-wide text-white">
              تحلیل رتبه
            </h1>
            <div className="w-24 h-px mx-auto mb-6 bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
            <p className="text-lg font-light leading-relaxed text-gray-300">
              هوش مصنوعی، راهنمای آینده‌ای روشن
            </p>

            {/* History Button */}
            {isAuthenticated && (
              <button
                onClick={handleShowHistory}
                className="px-6 py-2 mt-6 text-gray-300 transition-all duration-300 border rounded-full bg-white/5 border-white/10 hover:bg-white/10 backdrop-blur-sm"
              >
                📊 تاریخچه تحلیل‌ها
              </button>
            )}
          </div>

          {/* Elegant Form Card */}
          <div className="relative">
            {/* Glass morphism effect */}
            <div className="absolute inset-0 border bg-white/5 backdrop-blur-xl rounded-3xl border-white/10"></div>

            <div className="relative p-8 space-y-8">
              {error && (
                <div className="p-4 border bg-red-500/10 border-red-500/20 rounded-2xl backdrop-blur-sm">
                  <p className="font-medium text-center text-red-300">
                    {error}
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Input Section */}
                <div className="space-y-4">
                  <label className="block text-lg font-medium tracking-wide text-white">
                    رتبه کنکور در سهمیه
                  </label>

                  <div className="relative">
                    <input
                      type="number"
                      value={formData.rank}
                      onChange={(e) =>
                        setFormData({ ...formData, rank: e.target.value })
                      }
                      className="w-full px-6 py-4 text-xl text-center text-white placeholder-gray-400 transition-all duration-300 border bg-white/5 border-white/10 rounded-2xl focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 backdrop-blur-sm"
                      placeholder="5000"
                      min="1"
                      max="500000"
                      required
                    />

                    {/* Floating label effect */}
                    <div className="absolute inset-y-0 flex items-center pointer-events-none right-4">
                      <span className="text-sm text-gray-400">رتبه</span>
                    </div>
                  </div>

                  <p className="text-sm text-center text-gray-400">
                    سهمیه و رشته از پروفایل شما استفاده می‌شود
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full py-4 text-lg font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl disabled:opacity-50 disabled:transform-none overflow-hidden"
                >
                  {/* Button shine effect */}
                  <div className="absolute inset-0 transition-transform duration-1000 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:translate-x-full"></div>

                  <div className="relative flex items-center justify-center space-x-3">
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                        <span>در حال تحلیل...</span>
                      </>
                    ) : (
                      <>
                        <span>شروع تحلیل</span>
                        <span className="text-xl">→</span>
                      </>
                    )}
                  </div>
                </button>
              </form>
            </div>
          </div>
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-500">
              تحلیل توسط هوش مصنوعی پیشرفته
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
