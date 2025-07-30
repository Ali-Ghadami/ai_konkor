# سیستم پیش‌بینی قبولی دانشگاه

این سیستم با استفاده از الگوریتم‌های یادگیری ماشین، احتمال قبولی در دانشگاه‌ها و رشته‌های مختلف را بر اساس رتبه کشوری پیش‌بینی می‌کند.

## 🚀 راه‌اندازی سریع

### روش 1: استفاده از API (توصیه شده)

```bash
# نصب وابستگی‌ها
pip install -r requirements.txt

# راه‌اندازی API
python api.py
```

**API در آدرس `http://localhost:8000` در دسترس خواهد بود**

- **مستندات**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### روش 2: اسکریپت راه‌اندازی خودکار

```bash
python setup.py
```

### روش 3: Windows Batch Script

```cmd
start_api.bat
```

## 📡 API Endpoints

### پیش‌بینی تکی

```http
POST /predict
Content-Type: application/json

{
  "reshte": "riazi",
  "sahmie": "m1",
  "rotbe": 1000,
  "threshold": 0.5
}
```

### پاسخ نمونه

```json
{
  "success": true,
  "message": "پیش‌بینی با موفقیت انجام شد. 25 ترکیب یافت شد.",
  "predictions": [
    {
      "دانشگاه": "دانشگاه صنعتی شریف",
      "رشته": "مهندسی برق",
      "احتمال_قبولی": 95.2
    }
  ],
  "statistics": {
    "total_predictions": 25,
    "max_probability": 95.2,
    "average_probability": 73.5
  }
}
```

## 🧪 تست API

### استفاده از کلاینت Python

```python
from client import UniversityPredictionClient

client = UniversityPredictionClient()
result = client.predict_admission("riazi", "m1", 1000, 0.5)
print(result)
```

### تست خودکار

```bash
python client.py test
```

### کلاینت تعاملی

```bash
python client.py
```

### استفاده با curl

```bash
curl -X POST "http://localhost:8000/predict" \
     -H "Content-Type: application/json" \
     -d '{
       "reshte": "riazi",
       "sahmie": "m1",
       "rotbe": 1000,
       "threshold": 0.5
     }'
```

## ویژگی‌ها

- **پیش‌پردازش هوشمند داده‌ها**: تمیز کردن و آماده‌سازی داده‌های CSV
- **مدل‌های متنوع یادگیری ماشین**: Random Forest, Gradient Boosting, Logistic Regression
- **انتخاب خودکار بهترین مدل**: بر اساس معیارهای AUC و Cross-Validation
- **پیش‌بینی احتمالی**: محاسبه احتمال قبولی برای هر ترکیب دانشگاه-رشته
- **رابط کاربری تعاملی**: امکان پیش‌بینی آسان و مقایسه رتبه‌ها

## نصب و راه‌اندازی

### پیش‌نیازها

```bash
pip install -r requirements.txt
```

### اجرای آموزش مدل‌ها

```bash
python ai_train.py
```

این دستور تمام مدل‌ها را برای 9 مجموعه داده (riazi, tajrobi, ensani × m1, m2, m3) آموزش می‌دهد.

## استفاده از سیستم

### 1. استفاده تعاملی

```bash
python predict_admission.py
```

### 2. پیش‌بینی برای رتبه مشخص

```bash
python predict_admission.py predict model_name.joblib 1000 0.5
```

### 3. پیش‌بینی دسته‌ای

```bash
python predict_admission.py batch
```

## ساختار داده‌ها

فایل‌های CSV باید دارای ساختار زیر باشند:

| ستون          | توضیحات                 |
| ------------- | ----------------------- |
| دانشگاه       | نام دانشگاه             |
| رشته          | نام رشته تحصیلی         |
| رتبه در سهمیه | رتبه کشوری فرد قبول شده |

## مدل‌های یادگیری ماشین

سیستم از سه مدل اصلی استفاده می‌کند:

### 1. Random Forest

- **مزایا**: مقاوم در برابر overfitting، قابل تفسیر
- **کاربرد**: مناسب برای داده‌های پیچیده با تعاملات غیرخطی

### 2. Gradient Boosting

- **مزایا**: دقت بالا، انعطاف‌پذیری خوب
- **کاربرد**: بهینه برای مسائل پیچیده پیش‌بینی

### 3. Logistic Regression

- **مزایا**: سریع، قابل تفسیر، مناسب برای داده‌های خطی
- **کاربرد**: baseline model و مقایسه

## معیارهای ارزیابی

- **Accuracy**: دقت کلی مدل
- **AUC Score**: سطح زیر منحنی ROC
- **Cross-Validation**: ارزیابی متقابل 5-fold

## نمونه خروجی

```
پیش‌بینی برای رتبه 1000 (آستانه 30.0%):
------------------------------------------------------------
 1. دانشگاه صنعتی شریف        | مهندسی برق              |  95.2%
 2. دانشگاه تهران             | مهندسی کامپیوتر         |  89.7%
 3. دانشگاه صنعتی امیرکبیر    | مهندسی عمران            |  76.3%
 4. دانشگاه شهید بهشتی        | مهندسی مکانیک           |  68.9%
 5. دانشگاه اصفهان            | مهندسی شیمی             |  52.1%
```

## ویژگی‌های پیشرفته

### 1. پیش‌پردازش داده‌ها

- حذف داده‌های گمشده و نامعتبر
- تبدیل متن به عدد با Label Encoding
- استانداردسازی ویژگی‌ها
- ایجاد نمونه‌های منفی برای آموزش بهتر

### 2. ایجاد نمونه‌های منفی

سیستم به‌طور هوشمند نمونه‌های منفی (رتبه‌هایی که قبول نشده‌اند) ایجاد می‌کند تا مدل بتواند تشخیص دهد کدام رتبه‌ها شانس قبولی ندارند.

### 3. ذخیره و بازیابی مدل‌ها

```python
# ذخیره مدل
predictor.save_model("my_model.joblib")

# بارگذاری مدل
predictor.load_model("my_model.joblib")
```

## استفاده در کد

```python
from ai_train import UniversityAdmissionPredictor

# ایجاد و آموزش مدل
predictor = UniversityAdmissionPredictor()
files = ["data1.csv", "data2.csv", "data3.csv"]
df = predictor.preprocess_data(files)
predictor.train_models(df)

# پیش‌بینی
predictions = predictor.predict_admissions(rank=1000, threshold=0.5)

for pred in predictions:
    print(f"{pred['دانشگاه']} - {pred['رشته']}: {pred['احتمال_قبولی']:.1f}%")
```

## بهینه‌سازی و تنظیمات

### تنظیم آستانه احتمال

- **0.3**: نتایج جامع‌تر (بیشتر ترکیب‌ها)
- **0.5**: متعادل (پیشنهادی)
- **0.7**: محافظه‌کارانه (کمتر ترکیب‌ها)

### تنظیم پارامترهای مدل

می‌توانید پارامترهای مدل‌ها را در کلاس `UniversityAdmissionPredictor` تغییر دهید:

```python
# Random Forest
RandomForestClassifier(
    n_estimators=200,  # افزایش تعداد درخت‌ها
    max_depth=10,      # محدود کردن عمق
    random_state=42
)
```

## حل مشکلات رایج

### 1. خطای فایل یافت نشد

- مطمئن شوید فایل‌های CSV در مسیر صحیح قرار دارند
- بررسی کنید نام فایل‌ها صحیح باشد

### 2. خطای encoding

- فایل‌های CSV باید با encoding UTF-8 ذخیره شوند
- از نرم‌افزارهایی مثل Notepad++ برای تبدیل encoding استفاده کنید

### 3. کمبود داده

- حداقل 100 رکورد برای آموزش مناسب نیاز است
- در صورت کمبود داده، آستانه احتمال را کاهش دهید

### 4. دقت پایین مدل

- داده‌های بیشتری جمع‌آوری کنید
- ویژگی‌های جدید اضافه کنید (مثل سال قبولی، منطقه)
- پارامترهای مدل را تنظیم کنید

## مشارکت و توسعه

برای بهبود سیستم می‌توانید:

1. **ویژگی‌های جدید اضافه کنید**:

   - سال قبولی
   - منطقه جغرافیایی
   - نوع دانشگاه (دولتی/غیردولتی)

2. **مدل‌های جدید پیاده‌سازی کنید**:

   - Neural Networks
   - Support Vector Machines
   - XGBoost

3. **رابط کاربری گرافیکی ایجاد کنید**:
   - Streamlit
   - Flask
   - Django
