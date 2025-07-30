#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
اسکریپت راه‌اندازی API سیستم پیش‌بینی قبولی دانشگاه
"""

import os
import sys
import subprocess
import time
import requests
from pathlib import Path

def check_requirements():
    """بررسی و نصب وابستگی‌ها"""
    print("🔍 بررسی وابستگی‌ها...")
    
    try:
        import fastapi
        import uvicorn
        import pydantic
        print("✅ تمام وابستگی‌ها نصب شده‌اند")
        return True
    except ImportError as e:
        print(f"❌ وابستگی گمشده: {e}")
        print("📦 نصب وابستگی‌ها...")
        
        try:
            subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
            print("✅ وابستگی‌ها با موفقیت نصب شدند")
            return True
        except subprocess.CalledProcessError:
            print("❌ خطا در نصب وابستگی‌ها")
            return False

def check_models():
    """بررسی وجود مدل‌های آموزش دیده"""
    print("\n🤖 بررسی مدل‌های آموزش دیده...")
    
    model_patterns = [
        "admission_model_1399_riazi_m1.joblib",
        "admission_model_1399_riazi_m2.joblib", 
        "admission_model_1399_riazi_m3.joblib",
        "admission_model_1399_tajrobi_m1.joblib",
        "admission_model_1399_tajrobi_m2.joblib",
        "admission_model_1399_tajrobi_m3.joblib",
        "admission_model_1399_ensani_m1.joblib",
        "admission_model_1399_ensani_m2.joblib",
        "admission_model_1399_ensani_m3.joblib"
    ]
    
    found_models = []
    missing_models = []
    
    for model in model_patterns:
        if os.path.exists(model):
            found_models.append(model)
        else:
            missing_models.append(model)
    
    print(f"✅ مدل‌های موجود: {len(found_models)}")
    print(f"❌ مدل‌های گمشده: {len(missing_models)}")
    
    if missing_models:
        print("\n⚠️  مدل‌های زیر یافت نشدند:")
        for model in missing_models[:3]:  # نمایش سه مورد اول
            print(f"   • {model}")
        if len(missing_models) > 3:
            print(f"   ... و {len(missing_models) - 3} مورد دیگر")
        
        print("\n💡 برای آموزش مدل‌ها:")
        print("   python ai_train.py")
        
        if not found_models:
            print("\n❌ هیچ مدلی یافت نشد! ابتدا مدل‌ها را آموزش دهید.")
            return False
    
    return True

def check_data_files():
    """بررسی وجود فایل‌های داده"""
    print("\n📁 بررسی فایل‌های داده...")
    
    years = ["1399", "1400", "1401"]
    types = ["riazi", "tajrobi", "ensani"]
    sahmieh = ["m1", "m2", "m3"]
    
    total_files = 0
    found_files = 0
    
    for year in years:
        year_path = Path(year)
        if year_path.exists():
            for reshte in types:
                for sahmie in sahmieh:
                    file_path = year_path / f"dedup_{reshte}_{sahmie}.csv"
                    total_files += 1
                    if file_path.exists():
                        found_files += 1
    
    print(f"📊 فایل‌های داده: {found_files}/{total_files}")
    
    if found_files == 0:
        print("❌ هیچ فایل داده‌ای یافت نشد!")
        return False
    elif found_files < total_files:
        print("⚠️  برخی فایل‌های داده گمشده‌اند")
    else:
        print("✅ تمام فایل‌های داده موجود هستند")
    
    return True

def start_api_server():
    """راه‌اندازی سرور API"""
    print("\n🚀 راه‌اندازی سرور API...")
    
    try:
        # بررسی اگر سرور قبلاً در حال اجرا است
        try:
            response = requests.get("http://localhost:8000/health", timeout=2)
            if response.status_code == 200:
                print("⚠️  سرور API قبلاً در حال اجرا است!")
                return True
        except requests.RequestException:
            pass
        
        # راه‌اندازی سرور
        print("📡 در حال راه‌اندازی سرور...")
        print("🌐 آدرس: http://localhost:8000")
        print("📚 مستندات: http://localhost:8000/docs")
        print("🔄 ReDoc: http://localhost:8000/redoc")
        print("\n⏹️  برای توقف سرور: Ctrl+C")
        
        os.system("python api.py")
        return True
        
    except KeyboardInterrupt:
        print("\n\n⏹️  سرور متوقف شد")
        return True
    except Exception as e:
        print(f"❌ خطا در راه‌اندازی سرور: {e}")
        return False

def test_api_connection():
    """تست اتصال به API"""
    print("\n🧪 تست اتصال به API...")
    
    max_retries = 5
    for i in range(max_retries):
        try:
            response = requests.get("http://localhost:8000/health", timeout=2)
            if response.status_code == 200:
                health_data = response.json()
                print("✅ API در حال اجرا است")
                print(f"📊 وضعیت: {health_data.get('status', 'نامشخص')}")
                print(f"🤖 مدل‌های موجود: {len(health_data.get('available_models', []))}")
                return True
        except requests.RequestException:
            pass
        
        print(f"⏳ تلاش {i+1}/{max_retries}...")
        time.sleep(2)
    
    print("❌ امکان اتصال به API وجود ندارد")
    return False

def run_demo():
    """اجرای نمونه استفاده"""
    print("\n🎯 اجرای نمونه استفاده...")
    
    try:
        from client import UniversityPredictionClient
        
        client = UniversityPredictionClient()
        
        # تست پیش‌بینی
        print("📋 تست پیش‌بینی برای رتبه 1000 رشته ریاضی منطقه 1...")
        result = client.predict_admission("riazi", "m1", 1000, 0.5)
        
        if "error" in result:
            print(f"❌ خطا: {result['error']}")
        else:
            predictions = result.get('predictions', [])
            print(f"✅ تعداد نتایج: {len(predictions)}")
            
            if predictions:
                print("\n🏆 برترین گزینه‌ها:")
                for i, pred in enumerate(predictions[:3]):
                    print(f"  {i+1}. {pred['دانشگاه']} - {pred['رشته']} ({pred['احتمال_قبولی']:.1f}%)")
        
        return True
        
    except Exception as e:
        print(f"❌ خطا در اجرای نمونه: {e}")
        return False

def main():
    """تابع اصلی"""
    print("🎓 راه‌انداز API سیستم پیش‌بینی قبولی دانشگاه")
    print("="*60)
    
    # مرحله 1: بررسی وابستگی‌ها
    if not check_requirements():
        print("\n❌ خطا در نصب وابستگی‌ها. خروج...")
        return
    
    # مرحله 2: بررسی فایل‌های داده
    if not check_data_files():
        print("\n❌ فایل‌های داده یافت نشدند. خروج...")
        return
    
    # مرحله 3: بررسی مدل‌ها
    models_exist = check_models()
    
    # مرحله 4: پیشنهاد آموزش مدل‌ها
    if not models_exist:
        train_choice = input("\n❓ آیا می‌خواهید مدل‌ها را آموزش دهید؟ (y/n): ").strip().lower()
        if train_choice in ['y', 'yes', 'بله']:
            print("\n🏋️  آموزش مدل‌ها...")
            os.system("python ai_train.py")
            models_exist = check_models()
    
    if not models_exist:
        print("\n⚠️  بدون مدل، API محدود خواهد بود.")
    
    # مرحله 5: انتخاب عملکرد
    print("\n📋 گزینه‌های موجود:")
    print("1. راه‌اندازی سرور API")
    print("2. تست API (سرور باید در حال اجرا باشد)")
    print("3. اجرای نمونه استفاده")
    print("4. خروج")
    
    while True:
        choice = input("\nانتخاب کنید (1-4): ").strip()
        
        if choice == "1":
            start_api_server()
            break
        elif choice == "2":
            if test_api_connection():
                run_demo()
            break
        elif choice == "3":
            if test_api_connection():
                run_demo()
            else:
                print("💡 ابتدا سرور API را راه‌اندازی کنید")
            break
        elif choice == "4":
            print("👋 خداحافظ!")
            break
        else:
            print("❌ گزینه نامعتبر!")

if __name__ == "__main__":
    main()
