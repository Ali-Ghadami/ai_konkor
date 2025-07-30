import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import classification_report, accuracy_score, roc_auc_score
from sklearn.multioutput import MultiOutputClassifier
import joblib
import warnings
warnings.filterwarnings('ignore')

class UniversityAdmissionPredictor:
    def __init__(self):
        self.models = {}
        self.label_encoders = {}
        self.scaler = StandardScaler()
        self.university_major_combinations = []
        self.is_trained = False
        
    def preprocess_data(self, files):
        """پیش‌پردازش داده‌ها و ترکیب فایل‌های مختلف"""
        print("شروع پیش‌پردازش داده‌ها...")
        
        all_data = []
        
        for file_path in files:
            try:
                # خواندن فایل CSV با encoding مناسب
                df = pd.read_csv(file_path, encoding='utf-8')
                
                # تمیز کردن نام ستون‌ها
                df.columns = df.columns.str.strip()
                
                # بررسی ستون‌های مورد نیاز
                required_columns = ['دانشگاه', 'رشته', 'رتبه در سهمیه']
                if not all(col in df.columns for col in required_columns):
                    print(f"فایل {file_path} ساختار صحیح ندارد")
                    continue
                
                # تمیز کردن داده‌ها
                df['دانشگاه'] = df['دانشگاه'].str.strip()
                df['رشته'] = df['رشته'].str.strip()
                
                # حذف رکوردهای با داده‌های گمشده
                df = df.dropna()
                
                # تبدیل رتبه به عدد صحیح
                df['رتبه در سهمیه'] = pd.to_numeric(df['رتبه در سهمیه'], errors='coerce')
                df = df.dropna()
                
                # ایجاد کلید اصلی (دانشگاه + رشته)
                df['دانشگاه_رشته'] = df['دانشگاه'] + ' - ' + df['رشته']
                
                # اضافه کردن وضعیت قبولی (همه قبول شده‌ها هستند)
                df['قبولی'] = 1
                
                all_data.append(df)
                print(f"فایل {file_path} با موفقیت پردازش شد - {len(df)} رکورد")
                
            except Exception as e:
                print(f"خطا در پردازش فایل {file_path}: {str(e)}")
                continue
        
        if not all_data:
            raise ValueError("هیچ فایل معتبری یافت نشد")
        
        # ترکیب تمام داده‌ها
        combined_df = pd.concat(all_data, ignore_index=True)
        print(f"مجموع داده‌ها: {len(combined_df)} رکورد")
        
        return combined_df
    
    def create_training_data(self, df):
        """ایجاد داده‌های آموزشی با نمونه‌های منفی"""
        print("ایجاد داده‌های آموزشی...")
        
        # دریافت تمام ترکیب‌های منحصربه‌فرد دانشگاه-رشته
        unique_combinations = df['دانشگاه_رشته'].unique()
        self.university_major_combinations = unique_combinations
        
        # ایجاد نمونه‌های منفی (رتبه‌هایی که قبول نشده‌اند)
        negative_samples = []
        
        for combination in unique_combinations:
            combo_data = df[df['دانشگاه_رشته'] == combination]
            min_rank = combo_data['رتبه در سهمیه'].min()
            max_rank = combo_data['رتبه در سهمیه'].max()
            
            # ایجاد نمونه‌های منفی با رتبه‌های بالاتر
            negative_ranks = np.random.randint(max_rank + 1, max_rank + 1000, size=len(combo_data))
            
            for rank in negative_ranks:
                negative_samples.append({
                    'دانشگاه_رشته': combination,
                    'رتبه در سهمیه': rank,
                    'قبولی': 0
                })
        
        # ترکیب نمونه‌های مثبت و منفی
        positive_samples = df[['دانشگاه_رشته', 'رتبه در سهمیه', 'قبولی']].to_dict('records')
        all_samples = positive_samples + negative_samples
        
        training_df = pd.DataFrame(all_samples)
        print(f"داده‌های آموزشی آماده شد: {len(training_df)} نمونه")
        
        return training_df
    
    def train_models(self, df):
        """آموزش مدل‌های مختلف و انتخاب بهترین"""
        print("شروع آموزش مدل‌ها...")
        
        # آماده‌سازی داده‌ها
        training_data = self.create_training_data(df)
        
        # کدگذاری ترکیب‌های دانشگاه-رشته
        le_combination = LabelEncoder()
        training_data['دانشگاه_رشته_encoded'] = le_combination.fit_transform(training_data['دانشگاه_رشته'])
        self.label_encoders['دانشگاه_رشته'] = le_combination
        
        # آماده‌سازی ویژگی‌ها و برچسب‌ها
        X = training_data[['دانشگاه_رشته_encoded', 'رتبه در سهمیه']]
        y = training_data['قبولی']
        
        # استانداردسازی ویژگی‌ها
        X_scaled = self.scaler.fit_transform(X)
        
        # تقسیم داده‌ها
        X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42, stratify=y)
        
        # تعریف مدل‌های مختلف
        models_to_try = {
            'RandomForest': RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1),
            'GradientBoosting': GradientBoostingClassifier(random_state=42),
            'LogisticRegression': LogisticRegression(random_state=42, max_iter=1000)
        }
        
        best_model = None
        best_score = 0
        model_results = {}
        
        # آموزش و ارزیابی مدل‌ها
        for name, model in models_to_try.items():
            print(f"آموزش مدل {name}...")
            
            # آموزش مدل
            model.fit(X_train, y_train)
            
            # پیش‌بینی
            y_pred = model.predict(X_test)
            y_pred_proba = model.predict_proba(X_test)[:, 1]
            
            # ارزیابی
            accuracy = accuracy_score(y_test, y_pred)
            auc_score = roc_auc_score(y_test, y_pred_proba)
            cv_scores = cross_val_score(model, X_train, y_train, cv=5)
            
            model_results[name] = {
                'accuracy': accuracy,
                'auc': auc_score,
                'cv_mean': cv_scores.mean(),
                'cv_std': cv_scores.std()
            }
            
            print(f"{name} - دقت: {accuracy:.4f}, AUC: {auc_score:.4f}, CV: {cv_scores.mean():.4f} (±{cv_scores.std():.4f})")
            
            # انتخاب بهترین مدل بر اساس AUC
            if auc_score > best_score:
                best_score = auc_score
                best_model = model
                self.best_model_name = name
        
        self.models['main'] = best_model
        self.model_results = model_results
        self.is_trained = True
        
        print(f"\nبهترین مدل: {self.best_model_name} با AUC: {best_score:.4f}")
        
        return model_results
    
    def predict_admissions(self, rank, threshold=0.5):
        """پیش‌بینی احتمال قبولی برای یک رتبه مشخص"""
        if not self.is_trained:
            raise ValueError("مدل هنوز آموزش نداده شده است")
        
        predictions = []
        
        for combination in self.university_major_combinations:
            # کدگذاری ترکیب دانشگاه-رشته
            try:
                combo_encoded = self.label_encoders['دانشگاه_رشته'].transform([combination])[0]
            except ValueError:
                continue
            
            # آماده‌سازی ویژگی‌ها
            features = np.array([[combo_encoded, rank]])
            features_scaled = self.scaler.transform(features)
            
            # پیش‌بینی احتمال
            probability = self.models['main'].predict_proba(features_scaled)[0][1]
            
            if probability >= threshold:
                # تجزیه ترکیب به دانشگاه و رشته
                university, major = combination.split(' - ', 1)
                
                predictions.append({
                    'دانشگاه': university,
                    'رشته': major,
                    'احتمال_قبولی': probability * 100,
                    'ترکیب': combination
                })
        
        # مرتب‌سازی بر اساس احتمال قبولی
        predictions.sort(key=lambda x: x['احتمال_قبولی'], reverse=True)
        
        return predictions
    
    def get_rank_statistics(self, combination):
        """دریافت آمار رتبه‌ای برای یک ترکیب دانشگاه-رشته"""
        # این متد نیاز به داده‌های اصلی دارد که در آموزش نگهداری شوند
        pass
    
    def save_model(self, filepath):
        """ذخیره مدل آموزش دیده"""
        model_data = {
            'models': self.models,
            'label_encoders': self.label_encoders,
            'scaler': self.scaler,
            'university_major_combinations': self.university_major_combinations,
            'is_trained': self.is_trained,
            'best_model_name': getattr(self, 'best_model_name', None)
        }
        joblib.dump(model_data, filepath)
        print(f"مدل در {filepath} ذخیره شد")
    
    def load_model(self, filepath):
        """بارگذاری مدل از فایل"""
        model_data = joblib.load(filepath)
        self.models = model_data['models']
        self.label_encoders = model_data['label_encoders']
        self.scaler = model_data['scaler']
        self.university_major_combinations = model_data['university_major_combinations']
        self.is_trained = model_data['is_trained']
        self.best_model_name = model_data.get('best_model_name', 'Unknown')
        print(f"مدل از {filepath} بارگذاری شد")

def run_admission_predictor(files):
    """تابع اصلی برای اجرای پیش‌بینی قبولی دانشگاه"""
    
    # ایجاد نمونه از کلاس پیش‌بینی
    predictor = UniversityAdmissionPredictor()
    
    try:
        # پیش‌پردازش داده‌ها
        df = predictor.preprocess_data(files)
        
        # آموزش مدل‌ها
        model_results = predictor.train_models(df)
        
        # نمایش نتایج مدل‌ها
        print("\n" + "="*50)
        print("نتایج ارزیابی مدل‌ها:")
        print("="*50)
        for model_name, results in model_results.items():
            print(f"{model_name}:")
            print(f"  دقت (Accuracy): {results['accuracy']:.4f}")
            print(f"  AUC Score: {results['auc']:.4f}")
            print(f"  Cross-Validation: {results['cv_mean']:.4f} (±{results['cv_std']:.4f})")
            print()
        
        # ذخیره مدل
        model_filename = f"admission_model_{files[0].split('/')[1]}_{files[0].split('/')[2].split('_')[1]}_{files[0].split('/')[2].split('_')[2].split('.')[0]}.joblib"
        predictor.save_model(model_filename)
        
        # تست مدل با چند رتبه نمونه
        test_ranks = [100, 500, 1000, 2000, 5000]
        
        print("\n" + "="*50)
        print("نمونه پیش‌بینی‌ها:")
        print("="*50)
        
        for rank in test_ranks:
            print(f"\nپیش‌بینی برای رتبه {rank}:")
            predictions = predictor.predict_admissions(rank, threshold=0.3)
            
            if predictions:
                print(f"تعداد ترکیب‌های مناسب: {len(predictions)}")
                for i, pred in enumerate(predictions[:5]):  # نمایش 5 ترکیب برتر
                    print(f"  {i+1}. {pred['دانشگاه']} - {pred['رشته']}: {pred['احتمال_قبولی']:.1f}%")
                if len(predictions) > 5:
                    print(f"  ... و {len(predictions) - 5} ترکیب دیگر")
            else:
                print("  هیچ ترکیب مناسبی یافت نشد")
        
        return predictor
        
    except Exception as e:
        print(f"خطا در اجرای پیش‌بینی: {str(e)}")
        return None

def predict_for_rank(model_path, rank, threshold=0.5):
    """تابع مستقل برای پیش‌بینی با مدل ذخیره شده"""
    predictor = UniversityAdmissionPredictor()
    predictor.load_model(model_path)
    
    predictions = predictor.predict_admissions(rank, threshold)
    
    print(f"\nپیش‌بینی برای رتبه {rank} (آستانه {threshold*100}%):")
    print("-" * 60)
    
    if predictions:
        for i, pred in enumerate(predictions):
            print(f"{i+1:2d}. {pred['دانشگاه'][:30]:30} | {pred['رشته'][:25]:25} | {pred['احتمال_قبولی']:5.1f}%")
    else:
        print("هیچ ترکیب مناسبی یافت نشد")
    
    return predictions

def predict_by_parameters(reshte, sahmie, rotbe, threshold=0.5):
    """
    پیش‌بینی قبولی با دادن پارامترهای reshte، sahmie و rotbe
    
    Args:
        reshte (str): نوع رشته ('riazi', 'tajrobi', 'ensani')
        sahmie (str): نوع سهمیه ('m1', 'm2', 'm3')
        rotbe (int): رتبه کشوری
        threshold (float): آستانه احتمال (پیشنهاد: 0.5)
    
    Returns:
        list: لیست ترکیب‌های مناسب با احتمال قبولی
    """
    
    # ساخت نام فایل مدل
    model_filename = f"admission_model_1399_{reshte}_{sahmie}.joblib"
    
    try:
        # بررسی وجود فایل مدل
        import os
        if not os.path.exists(model_filename):
            print(f"خطا: فایل مدل {model_filename} یافت نشد!")
            print("ابتدا باید مدل‌ها را آموزش دهید با اجرای: python ai_train.py")
            return []
        
        # بارگذاری مدل و پیش‌بینی
        predictor = UniversityAdmissionPredictor()
        predictor.load_model(model_filename)
        
        predictions = predictor.predict_admissions(rotbe, threshold)
        
        # نمایش نتایج
        print(f"\n{'='*60}")
        print(f"پیش‌بینی قبولی برای:")
        print(f"  رشته: {reshte}")
        print(f"  سهمیه: {sahmie}")
        print(f"  رتبه: {rotbe}")
        print(f"  آستانه احتمال: {threshold*100}%")
        print(f"{'='*60}")
        
        if predictions:
            print(f"\n✅ تعداد ترکیب‌های مناسب: {len(predictions)}")
            print(f"\n🏆 برترین گزینه‌ها:")
            print("-" * 60)
            print(f"{'ردیف':<5} | {'دانشگاه':<30} | {'رشته':<25} | {'احتمال':<8}")
            print("-" * 60)
            
            for i, pred in enumerate(predictions[:10]):  # نمایش 10 گزینه برتر
                print(f"{i+1:<5} | {pred['دانشگاه'][:30]:<30} | {pred['رشته'][:25]:<25} | {pred['احتمال_قبولی']:>6.1f}%")
            
            if len(predictions) > 10:
                print(f"\n... و {len(predictions) - 10} ترکیب دیگر")
            
            # آمار کلی
            avg_prob = sum(p['احتمال_قبولی'] for p in predictions) / len(predictions)
            max_prob = predictions[0]['احتمال_قبولی']
            min_prob = predictions[-1]['احتمال_قبولی']
            
            print(f"\n📊 آمار کلی:")
            print(f"  • بالاترین احتمال: {max_prob:.1f}%")
            print(f"  • پایین‌ترین احتمال: {min_prob:.1f}%")
            print(f"  • میانگین احتمال: {avg_prob:.1f}%")
            
        else:
            print(f"\n❌ متأسفانه هیچ ترکیب مناسبی یافت نشد!")
            print(f"💡 پیشنهادات:")
            print(f"  • آستانه احتمال را کاهش دهید (مثلاً {threshold-0.1:.1f})")
            print(f"  • سهمیه‌های دیگر را نیز بررسی کنید")
        
        return predictions
        
    except Exception as e:
        print(f"❌ خطا در پیش‌بینی: {str(e)}")
        return []

def quick_predict():
    """تابع تعاملی برای پیش‌بینی سریع"""
    print("\n" + "="*50)
    print("🎯 سیستم پیش‌بینی سریع قبولی دانشگاه")
    print("="*50)
    
    # دریافت پارامترها از کاربر
    print("\n📝 لطفاً اطلاعات زیر را وارد کنید:")
    
    # انتخاب رشته
    print("\n1️⃣ نوع رشته:")
    print("   1. riazi (ریاضی)")
    print("   2. tajrobi (تجربی)")
    print("   3. ensani (انسانی)")
    
    reshte_map = {'1': 'riazi', '2': 'tajrobi', '3': 'ensani'}
    while True:
        reshte_choice = input("انتخاب کنید (1-3): ").strip()
        if reshte_choice in reshte_map:
            reshte = reshte_map[reshte_choice]
            break
        print("❌ انتخاب نامعتبر! لطفاً عدد 1، 2 یا 3 را وارد کنید.")
    
    # انتخاب سهمیه
    print("\n2️⃣ نوع سهمیه:")
    print("   1. m1 (منطقه یک)")
    print("   2. m2 (منطقه دو)")
    print("   3. m3 (منطقه سه)")
    
    sahmie_map = {'1': 'm1', '2': 'm2', '3': 'm3'}
    while True:
        sahmie_choice = input("انتخاب کنید (1-3): ").strip()
        if sahmie_choice in sahmie_map:
            sahmie = sahmie_map[sahmie_choice]
            break
        print("❌ انتخاب نامعتبر! لطفاً عدد 1، 2 یا 3 را وارد کنید.")
    
    # دریافت رتبه
    while True:
        try:
            rotbe = int(input("\n3️⃣ رتبه کشوری شما: "))
            if rotbe > 0:
                break
            else:
                print("❌ رتبه باید عددی مثبت باشد!")
        except ValueError:
            print("❌ لطفاً یک عدد صحیح وارد کنید!")
    
    # دریافت آستانه
    while True:
        try:
            threshold_input = input("\n4️⃣ آستانه احتمال (0.1 تا 1.0، پیشنهاد: 0.5): ").strip()
            if threshold_input == "":
                threshold = 0.5
                break
            threshold = float(threshold_input)
            if 0.1 <= threshold <= 1.0:
                break
            else:
                print("❌ آستانه باید بین 0.1 تا 1.0 باشد!")
        except ValueError:
            print("❌ لطفاً یک عدد اعشاری معتبر وارد کنید!")
    
    # اجرای پیش‌بینی
    return predict_by_parameters(reshte, sahmie, rotbe, threshold)
# --- Main execution call ---
if __name__ == '__main__':
    parameters = [
        {"reshte": "riazi", "sahmie": "m1"},
        {"reshte": "riazi", "sahmie": "m2"},
        {"reshte": "riazi", "sahmie": "m3"},
        {"reshte": "tajrobi", "sahmie": "m1"},
        {"reshte": "tajrobi", "sahmie": "m2"},
        {"reshte": "tajrobi", "sahmie": "m3"},
        {"reshte": "ensani", "sahmie": "m1"},
        {"reshte": "ensani", "sahmie": "m2"},
        {"reshte": "ensani", "sahmie": "m3"}
    ]
    
    print("سیستم پیش‌بینی قبولی دانشگاه")
    print("="*50)
    
    for param in parameters:
        reshte = param["reshte"]
        sahmie = param["sahmie"]
        
        print(f"\nپردازش داده‌های {reshte} - {sahmie}")
        print("-" * 30)
        
        file_1399 = f"1399/dedup_{reshte}_{sahmie}.csv"
        file_1400 = f"1400/dedup_{reshte}_{sahmie}.csv"
        file_1401 = f"1401/dedup_{reshte}_{sahmie}.csv"
        
        files = [file_1399, file_1400, file_1401]
        
        # اجرای پیش‌بینی برای این مجموعه داده
        predictor = run_admission_predictor(files)
        
        if predictor:
            print(f"مدل {reshte}_{sahmie} با موفقیت آموزش داده شد")
        else:
            print(f"خطا در آموزش مدل {reshte}_{sahmie}")
    
    print("\n" + "="*50)
    print("تمام مدل‌ها آموزش داده شدند!")
    print("="*50)
    
    # نمونه استفاده از مدل ذخیره شده
    print("\n🚀 نمونه استفاده از سیستم:")
    
    # نمونه پیش‌بینی با پارامترها
    try:
        print("\n📋 نمونه پیش‌بینی:")
        sample_predictions = predict_by_parameters("riazi", "m1", 1000, threshold=0.5)
        
        if sample_predictions:
            print(f"\n✅ نمونه پیش‌بینی با موفقیت انجام شد!")
        
        print("\n" + "="*50)
        print("🎯 برای استفاده تعاملی:")
        print("="*50)
        print("از یکی از روش‌های زیر استفاده کنید:")
        print("\n1️⃣ استفاده در کد:")
        print("   predictions = predict_by_parameters('riazi', 'm1', 1500)")
        print("\n2️⃣ استفاده تعاملی:")
        print("   از تابع quick_predict() استفاده کنید")
        print("\n3️⃣ استفاده از فایل جداگانه:")
        print("   python predict_admission.py")
        
        # پیشنهاد اجرای تعاملی
        user_input = input("\n❓ آیا می‌خواهید الان پیش‌بینی تعاملی انجام دهید؟ (y/n): ").strip().lower()
        if user_input in ['y', 'yes', 'بله', 'آره']:
            quick_predict()
            
    except Exception as e:
        print(f"❌ خطا در نمونه استفاده: {str(e)}")
        print("💡 احتمالاً مدل هنوز ذخیره نشده است")