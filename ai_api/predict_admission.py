#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
سیستم پیش‌بینی قبولی دانشگاه
"""

from ai_train import predict_by_parameters

def interactive_prediction():
    """پیش‌بینی تعاملی"""
    print("\n" + "="*60)
    print("سیستم پیش‌بینی قبولی دانشگاه")
    print("="*60)
    
    predict_with_parameters()

def predict_with_parameters():
    """پیش‌بینی با دادن پارامترهای مستقیم"""
    print("\n" + "="*60)
    print("پیش‌بینی با پارامترهای مستقیم")
    print("="*60)
    
    try:
        # دریافت ورودی‌ها
        print("\nلطفاً اطلاعات زیر را وارد کنید:")
        
        reshte = input("نوع رشته (riazi/tajrobi/ensani): ").strip().lower()
        if reshte not in ['riazi', 'tajrobi', 'ensani']:
            print("❌ نوع رشته باید یکی از: riazi, tajrobi, ensani باشد")
            return
        
        sahmie = input("نوع سهمیه (m1/m2/m3): ").strip().lower()
        if sahmie not in ['m1', 'm2', 'm3']:
            print("❌ نوع سهمیه باید یکی از: m1, m2, m3 باشد")
            return
        
        rotbe = int(input("رتبه کشوری: "))
        if rotbe <= 0:
            print("❌ رتبه باید عددی مثبت باشد")
            return
        
        threshold = float(input("آستانه احتمال (پیشنهاد: 0.5): ") or "0.5")
        if not 0.1 <= threshold <= 1.0:
            print("❌ آستانه باید بین 0.1 تا 1.0 باشد")
            return
        
        # اجرای پیش‌بینی
        predictions = predict_by_parameters(reshte, sahmie, rotbe, threshold)
        
        # پیشنهاد ذخیره
        if predictions:
            save_choice = input("\nآیا می‌خواهید نتایج را ذخیره کنید؟ (y/n): ").strip().lower()
            if save_choice in ['y', 'yes', 'بله']:
                save_predictions_to_file(predictions, reshte, sahmie, rotbe)
        
    except ValueError:
        print("❌ لطفاً مقادیر عددی معتبر وارد کنید")
    except Exception as e:
        print(f"❌ خطا: {e}")

def save_predictions_to_file(predictions, reshte, sahmie, rotbe):
    """ذخیره نتایج در فایل"""
    import pandas as pd
    from datetime import datetime
    
    try:
        # تبدیل به DataFrame
        df = pd.DataFrame(predictions)
        
        # ایجاد نام فایل
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"predictions_{reshte}_{sahmie}_rank_{rotbe}_{timestamp}.csv"
        
        # اضافه کردن اطلاعات بیشتر
        df['رشته_ورودی'] = reshte
        df['سهمیه_ورودی'] = sahmie
        df['رتبه_ورودی'] = rotbe
        df['تاریخ_پیش_بینی'] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        
        # ذخیره
        df.to_csv(filename, index=False, encoding='utf-8-sig')
        print(f"✅ نتایج در فایل {filename} ذخیره شد")
        
    except Exception as e:
        print(f"❌ خطا در ذخیره فایل: {e}")

if __name__ == "__main__":
    interactive_prediction()
