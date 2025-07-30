@echo off
chcp 65001 >nul
echo 🎓 سیستم پیش‌بینی قبولی دانشگاه
echo ================================

echo.
echo 📦 نصب وابستگی‌ها...
pip install -r requirements.txt

echo.
echo 🤖 بررسی مدل‌ها...
if not exist "admission_model_1399_riazi_m1.joblib" (
    echo ⚠️  مدل‌ها یافت نشدند
    echo 🏋️  آموزش مدل‌ها...
    python ai_train.py
)

echo.
echo 🚀 راه‌اندازی API...
echo 🌐 آدرس: http://localhost:8000
echo 📚 مستندات: http://localhost:8000/docs
echo.
echo ⏹️  برای توقف: Ctrl+C
echo.

python api.py

pause
