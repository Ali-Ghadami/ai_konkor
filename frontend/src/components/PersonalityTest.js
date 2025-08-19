import React, { useState, useEffect } from "react";

const PersonalityTest = ({ onBack }) => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [hasCompletedTest, setHasCompletedTest] = useState(false);

  // Fetch questions and check if user has already completed the test
  useEffect(() => {
    fetchQuestions();
    checkPreviousTest();
  }, []);

  const checkPreviousTest = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        "http://localhost:5000/api/personality/my-answers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        if (data.answers && data.answers.length > 0) {
          setHasCompletedTest(true);
        }
      }
    } catch (err) {
      console.log("Error checking previous test:", err);
    }
  };

  const fetchQuestions = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        "http://localhost:5000/api/personality/questions",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log("Fetched questions:", data);
        setQuestions(data.questions || []);
      } else {
        setError("خطا در دریافت سوالات");
      }
    } catch (err) {
      setError("خطا در اتصال به سرور");
    } finally {
      setLoading(false);
    }
  };

  // Handle answer change
  const handleAnswerChange = (questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  // Submit all answers
  const handleSubmit = async () => {
    if (Object.keys(answers).length !== questions.length) {
      setError("لطفاً به همه سوالات پاسخ دهید");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const answersArray = Object.entries(answers).map(
        ([questionId, answer]) => ({
          question_id: questionId,
          answer: answer,
        })
      );

      const response = await fetch(
        "http://localhost:5000/api/personality/answers",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            answers: answersArray,
          }),
        }
      );

      if (response.ok) {
        setSuccess(true);
        // Mark test as completed for this user
        setHasCompletedTest(true);
        setTimeout(() => {
          onBack();
        }, 2000);
      } else {
        const data = await response.json();
        setError(data.message || "خطا در ثبت پاسخ‌ها");
      }
    } catch (err) {
      setError("خطا در اتصال به سرور");
    } finally {
      setSubmitting(false);
    }
  };

  // Calculate progress
  const progress = (Object.keys(answers).length / questions.length) * 100;
  const isAllAnswered = Object.keys(answers).length === questions.length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 border-4 border-purple-400 rounded-full border-t-transparent animate-spin"></div>
          <p className="text-xl text-white">در حال بارگذاری سوالات...</p>
        </div>
      </div>
    );
  }

  if (hasCompletedTest) {
    return (
      <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
        {/* Elegant Background */}
        <div className="absolute inset-0">
          <div className="absolute rounded-full w-96 h-96 top-1/4 left-1/4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 filter blur-3xl animate-pulse"></div>
          <div className="absolute rounded-full bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 filter blur-3xl animate-pulse"></div>
          <div className="absolute w-64 h-64 transform -translate-x-1/2 -translate-y-1/2 rounded-full top-1/2 left-1/2 bg-gradient-to-r from-green-500/5 to-emerald-500/5 filter blur-3xl animate-pulse"></div>
        </div>

        {/* Main Content Card */}
        <div className="relative z-10 w-full max-w-2xl mx-4">
          <div className="relative">
            {/* Glass Card Background */}
            <div className="absolute inset-0 border shadow-2xl bg-white/5 backdrop-blur-xl rounded-3xl border-white/10"></div>

            {/* Card Content */}
            <div className="relative p-12 text-center">
              {/* Success Icon */}
              <div className="flex items-center justify-center w-24 h-24 mx-auto mb-8 rounded-full shadow-2xl bg-gradient-to-r from-green-600 to-emerald-600 animate-pulse">
                <span className="text-4xl">✅</span>
              </div>

              {/* Title */}
              <h1 className="mb-6 text-5xl font-light tracking-wide text-white">
                تست تکمیل شده
              </h1>

              {/* Decorative Line */}
              <div className="w-32 h-px mx-auto mb-8 bg-gradient-to-r from-transparent via-green-400 to-transparent"></div>

              {/* Description */}
              <div className="mb-10">
                <p className="mb-4 text-xl leading-relaxed text-gray-300">
                  شما قبلاً این تست را با موفقیت تکمیل کرده‌اید
                </p>
                <div className="inline-flex items-center px-6 py-3 border rounded-full bg-green-500/20 border-green-500/30">
                  <span className="font-medium text-green-300">
                    🔒 هر کاربر فقط یک بار می‌تواند تست شخصیت دهد
                  </span>
                </div>
              </div>

              {/* Back Button */}
              <button
                onClick={onBack}
                className="relative px-10 py-4 overflow-hidden text-lg font-medium text-white transition-all duration-300 transform shadow-2xl group rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 hover:scale-105"
              >
                {/* Button shine effect */}
                <div className="absolute inset-0 transition-transform duration-1000 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:translate-x-full"></div>

                <div className="relative flex items-center justify-center space-x-3">
                  <span className="text-xl">←</span>
                  <span>بازگشت به صفحه اصلی</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
        <div className="text-center">
          <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-green-500 rounded-full">
            <span className="text-3xl text-white">✓</span>
          </div>
          <h2 className="mb-4 text-3xl font-light text-white">
            تست با موفقیت تکمیل شد!
          </h2>
          <p className="mb-8 text-gray-300">پاسخ‌های شما ثبت شد</p>
          <div className="w-8 h-8 mx-auto border-2 border-white rounded-full border-t-transparent animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
      {/* Elegant Background */}
      <div className="absolute inset-0">
        <div className="absolute w-64 h-64 rounded-full top-20 left-20 bg-gradient-to-r from-purple-500/10 to-pink-500/10 filter blur-3xl animate-pulse"></div>
        <div className="absolute rounded-full bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 filter blur-3xl animate-pulse"></div>
        <div className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-teal-500/5 to-purple-500/5 filter blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-4xl px-4 py-12 mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full shadow-2xl bg-gradient-to-r from-purple-600 to-pink-600">
            <span className="text-2xl">🧠</span>
          </div>
          <h1 className="mb-4 text-4xl font-light tracking-wide text-white">
            تست شخصیت‌شناسی
          </h1>
          <div className="w-24 h-px mx-auto mb-6 bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
          <p className="mb-8 text-lg text-gray-300">
            به سوالات زیر با دقت پاسخ دهید
          </p>

          {/* Back Button */}
          <button
            onClick={onBack}
            className="px-6 py-2 text-gray-300 transition-all duration-300 border rounded-full bg-white/5 border-white/10 hover:bg-white/10 backdrop-blur-sm"
          >
            ← بازگشت
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="relative">
            <div className="absolute inset-0 border bg-white/5 backdrop-blur-xl rounded-2xl border-white/10"></div>
            <div className="relative p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-white">پیشرفت تست</span>
                <span className="font-medium text-purple-400">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/10">
                <div
                  className="h-3 transition-all duration-500 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="mt-2 text-sm text-center text-gray-400">
                {Object.keys(answers).length} از {questions.length} سوال پاسخ
                داده شده
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="p-4 mb-8 text-center border bg-red-500/10 border-red-500/20 rounded-2xl backdrop-blur-sm">
            <p className="text-red-300">{error}</p>
          </div>
        )}

        {/* Questions */}
        <div className="space-y-8">
          {questions.map((question, index) => (
            <div key={question._id} className="relative">
              <div className="absolute inset-0 border bg-white/5 backdrop-blur-xl rounded-3xl border-white/10"></div>
              <div className="relative p-8">
                {/* Question Header */}
                <div className="flex items-center mb-6">
                  <div className="flex items-center justify-center w-12 h-12 mr-4 font-bold text-white rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-xl font-medium text-white">
                      {question.question_text}
                    </h3>
                    <div className="flex items-center">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          question.question_type === "multiple_choice"
                            ? "bg-blue-500/20 text-blue-300"
                            : "bg-green-500/20 text-green-300"
                        }`}
                      >
                        {question.question_type === "multiple_choice"
                          ? "🔘 چندگزینه‌ای"
                          : "📝 توضیحی"}
                      </span>
                      {answers[question._id] && (
                        <span className="inline-flex items-center px-3 py-1 mr-3 text-sm font-medium text-green-300 rounded-full bg-green-500/20">
                          ✓ پاسخ داده شده
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Answer Section */}
                {question.question_type === "multiple_choice" ? (
                  <div className="space-y-3">
                    {question.options?.map((option, optionIndex) => (
                      <label
                        key={optionIndex}
                        className="flex items-center p-4 transition-all duration-200 border cursor-pointer bg-white/5 rounded-2xl border-white/10 hover:bg-white/10 group"
                      >
                        <input
                          type="radio"
                          name={`question_${question._id}`}
                          value={option}
                          checked={answers[question._id] === option}
                          onChange={(e) =>
                            handleAnswerChange(question._id, e.target.value)
                          }
                          className="w-5 h-5 text-purple-500 rounded-full bg-white/10 border-white/20 focus:ring-purple-400 focus:ring-2"
                        />
                        <span className="mr-3 text-white transition-colors group-hover:text-purple-300">
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <div>
                    <textarea
                      value={answers[question._id] || ""}
                      onChange={(e) =>
                        handleAnswerChange(question._id, e.target.value)
                      }
                      placeholder="پاسخ خود را در اینجا بنویسید..."
                      rows={4}
                      className="w-full px-4 py-3 text-white placeholder-gray-400 transition-all duration-300 border resize-none bg-white/5 border-white/10 rounded-2xl focus:border-purple-400/50 focus:outline-none focus:ring-2 focus:ring-purple-400/20 backdrop-blur-sm"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        {questions.length > 0 && (
          <div className="mt-16 text-center">
            <div className="relative">
              <div className="absolute inset-0 border bg-gradient-to-r from-purple-600/10 to-pink-600/10 backdrop-blur-xl rounded-3xl border-white/10"></div>
              <div className="relative p-8">
                <button
                  onClick={handleSubmit}
                  disabled={!isAllAnswered || submitting}
                  className={`group relative px-12 py-4 text-lg font-medium text-white rounded-2xl transition-all duration-300 transform overflow-hidden ${
                    isAllAnswered && !submitting
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 hover:scale-105 shadow-2xl"
                      : "bg-gray-600 cursor-not-allowed opacity-50"
                  }`}
                >
                  {/* Button shine effect */}
                  {isAllAnswered && !submitting && (
                    <div className="absolute inset-0 transition-transform duration-1000 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:translate-x-full"></div>
                  )}

                  <div className="relative flex items-center justify-center space-x-3">
                    {submitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                        <span>در حال ثبت پاسخ‌ها...</span>
                      </>
                    ) : (
                      <>
                        <span>ثبت پاسخ‌ها</span>
                        <span className="text-xl">✓</span>
                      </>
                    )}
                  </div>
                </button>

                {!isAllAnswered && (
                  <p className="mt-4 text-sm text-gray-400">
                    برای ثبت نهایی، لطفاً به همه سوالات پاسخ دهید
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {questions.length === 0 && !loading && (
          <div className="py-16 text-center">
            <div className="mb-4 text-4xl">📝</div>
            <p className="mb-2 text-lg text-gray-400">هیچ سوالی یافت نشد</p>
            <p className="text-sm text-gray-500">
              در حال حاضر سوالی برای نمایش وجود ندارد
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalityTest;
