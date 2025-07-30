#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
کلاینت نمونه برای تست API سیستم پیش‌بینی قبولی دانشگاه
"""

import requests
import json
from typing import Dict, List

class UniversityPredictionClient:
    """کلاینت برای ارتباط با API پیش‌بینی قبولی دانشگاه"""
    
    def __init__(self, base_url: str = "http://localhost:8000"):
        self.base_url = base_url.rstrip('/')
        
    def health_check(self) -> Dict:
        """بررسی وضعیت سلامت API"""
        try:
            response = requests.get(f"{self.base_url}/health")
            response.raise_for_status()
            return response.json()
        except Exception as e:
            return {"error": str(e)}
    
    def predict_admission(self, reshte: str, sahmie: str, rotbe: int, threshold: float = 0.5) -> Dict:
        """پیش‌بینی احتمال قبولی"""
        try:
            data = {
                "reshte": reshte,
                "sahmie": sahmie,
                "rotbe": rotbe,
                "threshold": threshold
            }
            
            response = requests.post(
                f"{self.base_url}/predict",
                json=data,
                headers={"Content-Type": "application/json"}
            )
            response.raise_for_status()
            return response.json()
        except Exception as e:
            return {"error": str(e)}
    
    def batch_predict(self, requests_list: List[Dict]) -> Dict:
        """پیش‌بینی دسته‌ای"""
        try:
            response = requests.post(
                f"{self.base_url}/batch_predict",
                json=requests_list,
                headers={"Content-Type": "application/json"}
            )
            response.raise_for_status()
            return response.json()
        except Exception as e:
            return {"error": str(e)}
    
    def get_models(self) -> Dict:
        """دریافت لیست مدل‌های موجود"""
        try:
            response = requests.get(f"{self.base_url}/models")
            response.raise_for_status()
            return response.json()
        except Exception as e:
            return {"error": str(e)}
    
    def get_stats(self) -> Dict:
        """دریافت آمار کلی API"""
        try:
            response = requests.get(f"{self.base_url}/stats")
            response.raise_for_status()
            return response.json()
        except Exception as e:
            return {"error": str(e)}

def test_api():
    """تست کامل API"""
    print("🧪 شروع تست API سیستم پیش‌بینی قبولی دانشگاه")
    print("="*60)
    
    # ایجاد کلاینت
    client = UniversityPredictionClient()
    
    # تست 1: بررسی سلامت
    print("\n1️⃣ تست بررسی سلامت:")
    health = client.health_check()
    if "error" in health:
        print(f"❌ خطا: {health['error']}")
        return
    else:
        print(f"✅ وضعیت: {health.get('status', 'نامشخص')}")
        print(f"📊 مدل‌های موجود: {len(health.get('available_models', []))}")
    
    # تست 2: دریافت اطلاعات مدل‌ها
    print("\n2️⃣ تست دریافت مدل‌ها:")
    models = client.get_models()
    if "error" in models:
        print(f"❌ خطا: {models['error']}")
    else:
        print(f"✅ تعداد مدل‌ها: {models.get('total_models', 0)}")
        print("📋 مدل‌های موجود:")
        for model_name in models.get('available_models', {}):
            print(f"   • {model_name}")
    
    # تست 3: پیش‌بینی تکی
    print("\n3️⃣ تست پیش‌بینی تکی:")
    prediction = client.predict_admission("riazi", "m1", 1000, 0.5)
    if "error" in prediction:
        print(f"❌ خطا: {prediction['error']}")
    else:
        print(f"✅ تعداد پیش‌بینی‌ها: {len(prediction.get('predictions', []))}")
        if prediction.get('predictions'):
            top_prediction = prediction['predictions'][0]
            print(f"🏆 برترین گزینه: {top_prediction.get('دانشگاه')} - {top_prediction.get('رشته')}")
            print(f"📈 احتمال: {top_prediction.get('احتمال_قبولی', 0):.1f}%")
    
    # تست 4: پیش‌بینی دسته‌ای
    print("\n4️⃣ تست پیش‌بینی دسته‌ای:")
    batch_requests = [
        {"reshte": "riazi", "sahmie": "m1", "rotbe": 500, "threshold": 0.6},
        {"reshte": "tajrobi", "sahmie": "m2", "rotbe": 1500, "threshold": 0.4},
        {"reshte": "ensani", "sahmie": "m3", "rotbe": 2000, "threshold": 0.3}
    ]
    
    batch_result = client.batch_predict(batch_requests)
    if "error" in batch_result:
        print(f"❌ خطا: {batch_result['error']}")
    else:
        summary = batch_result.get('summary', {})
        print(f"✅ کل درخواست‌ها: {summary.get('total_requests', 0)}")
        print(f"✅ موفق: {summary.get('successful', 0)}")
        print(f"❌ ناموفق: {summary.get('failed', 0)}")
        print(f"📊 نرخ موفقیت: {summary.get('success_rate', 0):.1f}%")
    
    # تست 5: دریافت آمار
    print("\n5️⃣ تست دریافت آمار:")
    stats = client.get_stats()
    if "error" in stats:
        print(f"❌ خطا: {stats['error']}")
    else:
        print(f"✅ نام API: {stats.get('api_info', {}).get('name', 'نامشخص')}")
        print(f"📊 تعداد مدل‌ها: {stats.get('models', {}).get('total_available', 0)}")
        print(f"📁 تعداد فایل‌های داده: {stats.get('data', {}).get('total_data_files', 0)}")
    
    print("\n" + "="*60)
    print("🎉 تست API به پایان رسید!")

def interactive_client():
    """کلاینت تعاملی برای تست API"""
    print("\n🖥️ کلاینت تعاملی API")
    print("="*40)
    
    client = UniversityPredictionClient()
    
    # بررسی اتصال
    health = client.health_check()
    if "error" in health:
        print(f"❌ خطا در اتصال به API: {health['error']}")
        print("💡 مطمئن شوید که سرور API در حال اجرا است")
        return
    
    print(f"✅ اتصال برقرار شد - وضعیت: {health.get('status')}")
    
    while True:
        print("\n📋 گزینه‌های موجود:")
        print("1. پیش‌بینی تکی")
        print("2. نمایش مدل‌های موجود")
        print("3. آمار API")
        print("4. خروج")
        
        choice = input("\nانتخاب کنید (1-4): ").strip()
        
        if choice == "1":
            try:
                print("\n📝 اطلاعات مورد نیاز:")
                reshte = input("رشته (riazi/tajrobi/ensani): ").strip()
                sahmie = input("سهمیه (m1/m2/m3): ").strip()
                rotbe = int(input("رتبه: "))
                threshold = float(input("آستانه (پیشنهاد 0.5): ") or "0.5")
                
                print("\n⏳ در حال پردازش...")
                result = client.predict_admission(reshte, sahmie, rotbe, threshold)
                
                if "error" in result:
                    print(f"❌ خطا: {result['error']}")
                else:
                    predictions = result.get('predictions', [])
                    print(f"\n✅ تعداد نتایج: {len(predictions)}")
                    
                    if predictions:
                        print("\n🏆 برترین گزینه‌ها:")
                        for i, pred in enumerate(predictions[:5]):
                            print(f"{i+1}. {pred['دانشگاه']} - {pred['رشته']} ({pred['احتمال_قبولی']:.1f}%)")
                    else:
                        print("❌ هیچ نتیجه‌ای یافت نشد")
                        
            except ValueError:
                print("❌ لطفاً مقادیر معتبر وارد کنید")
            except Exception as e:
                print(f"❌ خطا: {e}")
        
        elif choice == "2":
            models = client.get_models()
            if "error" in models:
                print(f"❌ خطا: {models['error']}")
            else:
                print(f"\n📊 تعداد مدل‌ها: {models.get('total_models', 0)}")
                for model_name, info in models.get('available_models', {}).items():
                    print(f"• {model_name} ({info.get('reshte')} - {info.get('sahmie')})")
        
        elif choice == "3":
            stats = client.get_stats()
            if "error" in stats:
                print(f"❌ خطا: {stats['error']}")
            else:
                print(f"\n📊 آمار API:")
                print(f"• نام: {stats.get('api_info', {}).get('name')}")
                print(f"• ورژن: {stats.get('api_info', {}).get('version')}")
                print(f"• تعداد مدل‌ها: {stats.get('models', {}).get('total_available')}")
                print(f"• فایل‌های داده: {stats.get('data', {}).get('total_data_files')}")
        
        elif choice == "4":
            print("👋 خداحافظ!")
            break
        
        else:
            print("❌ گزینه نامعتبر!")

if __name__ == "__main__":
    import sys
    
    if len(sys.argv) > 1 and sys.argv[1] == "test":
        test_api()
    else:
        interactive_client()
