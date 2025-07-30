# API سیستم پیش‌بینی قبولی دانشگاه

این API امکان پیش‌بینی احتمال قبولی در دانشگاه‌ها و رشته‌های مختلف را بر اساس رتبه کشوری فراهم می‌کند.

## 🚀 راه‌اندازی سریع

### نصب وابستگی‌ها

```bash
pip install -r requirements.txt
```

### اجرای API

```bash
python api.py
```

API در آدرس `http://localhost:8000` در دسترس خواهد بود.

## 📚 مستندات

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🔗 Endpoints

### 1. GET `/`

صفحه اصلی API

**پاسخ نمونه:**

```json
{
  "message": "سیستم پیش‌بینی قبولی دانشگاه",
  "version": "1.0.0",
  "docs": "/docs",
  "health": "/health",
  "predict": "/predict"
}
```

### 2. GET `/health`

بررسی وضعیت سلامت API

**پاسخ نمونه:**

```json
{
  "status": "healthy",
  "message": "API سالم است. 9 مدل در دسترس",
  "available_models": [
    "riazi_m1",
    "riazi_m2",
    "riazi_m3",
    "tajrobi_m1",
    "tajrobi_m2",
    "tajrobi_m3",
    "ensani_m1",
    "ensani_m2",
    "ensani_m3"
  ],
  "timestamp": "2025-07-29T12:00:00"
}
```

### 3. POST `/predict`

پیش‌بینی احتمال قبولی برای یک رتبه

**ورودی:**

```json
{
  "reshte": "riazi",
  "sahmie": "m1",
  "rotbe": 1000,
  "threshold": 0.5
}
```

**خروجی:**

```json
{
  "success": true,
  "message": "پیش‌بینی با موفقیت انجام شد. 25 ترکیب یافت شد.",
  "request_info": {
    "reshte": "riazi",
    "sahmie": "m1",
    "rotbe": 1000,
    "threshold": 0.5
  },
  "predictions": [
    {
      "دانشگاه": "دانشگاه صنعتی شریف",
      "رشته": "مهندسی برق",
      "احتمال_قبولی": 95.2,
      "ترکیب": "دانشگاه صنعتی شریف - مهندسی برق"
    }
  ],
  "statistics": {
    "total_predictions": 25,
    "max_probability": 95.2,
    "min_probability": 52.1,
    "average_probability": 73.5
  },
  "timestamp": "2025-07-29T12:00:00"
}
```

### 4. POST `/batch_predict`

پیش‌بینی دسته‌ای برای چندین درخواست

**ورودی:**

```json
[
  {
    "reshte": "riazi",
    "sahmie": "m1",
    "rotbe": 500,
    "threshold": 0.6
  },
  {
    "reshte": "tajrobi",
    "sahmie": "m2",
    "rotbe": 1500,
    "threshold": 0.4
  }
]
```

**خروجی:**

```json
{
  "batch_results": [
    {
      "index": 0,
      "success": true,
      "request": {
        "reshte": "riazi",
        "sahmie": "m1",
        "rotbe": 500,
        "threshold": 0.6
      },
      "predictions": [...],
      "statistics": {...}
    }
  ],
  "summary": {
    "total_requests": 2,
    "successful": 2,
    "failed": 0,
    "success_rate": 100.0
  },
  "timestamp": "2025-07-29T12:00:00"
}
```

### 5. GET `/models`

دریافت لیست مدل‌های موجود

**پاسخ نمونه:**

```json
{
  "available_models": {
    "riazi_m1": {
      "file_path": "admission_model_1399_riazi_m1.joblib",
      "file_size": 1048576,
      "last_modified": "2025-07-29T10:00:00",
      "reshte": "riazi",
      "sahmie": "m1"
    }
  },
  "total_models": 9,
  "timestamp": "2025-07-29T12:00:00"
}
```

### 6. GET `/stats`

دریافت آمار کلی API

**پاسخ نمونه:**

```json
{
  "api_info": {
    "name": "سیستم پیش‌بینی قبولی دانشگاه",
    "version": "1.0.0",
    "description": "API برای پیش‌بینی احتمال قبولی در دانشگاه‌ها"
  },
  "models": {
    "total_available": 9,
    "available_combinations": [
      "riazi_m1",
      "riazi_m2",
      "riazi_m3",
      "tajrobi_m1",
      "tajrobi_m2",
      "tajrobi_m3",
      "ensani_m1",
      "ensani_m2",
      "ensani_m3"
    ],
    "supported_reshte": ["riazi", "tajrobi", "ensani"],
    "supported_sahmie": ["m1", "m2", "m3"]
  },
  "data": {
    "total_data_files": 27,
    "years_covered": ["1399", "1400", "1401"]
  },
  "endpoints": {
    "GET /": "صفحه اصلی",
    "GET /health": "بررسی سلامت",
    "POST /predict": "پیش‌بینی تکی",
    "POST /batch_predict": "پیش‌بینی دسته‌ای",
    "GET /models": "لیست مدل‌ها",
    "GET /stats": "آمار API"
  },
  "timestamp": "2025-07-29T12:00:00"
}
```

## 📋 پارامترهای ورودی

### reshte (رشته)

- **نوع**: string
- **مقادیر مجاز**: `"riazi"`, `"tajrobi"`, `"ensani"`
- **الزامی**: بله
- **توضیح**: نوع رشته تحصیلی

### sahmie (سهمیه)

- **نوع**: string
- **مقادیر مجاز**: `"m1"`, `"m2"`, `"m3"`
- **الزامی**: بله
- **توضیح**: نوع سهمیه (منطقه یک، دو، سه)

### rotbe (رتبه)

- **نوع**: integer
- **محدوده**: عدد مثبت (> 0)
- **الزامی**: بله
- **توضیح**: رتبه کشوری

### threshold (آستانه)

- **نوع**: float
- **محدوده**: 0.1 تا 1.0
- **پیشفرض**: 0.5
- **الزامی**: خیر
- **توضیح**: آستانه احتمال پذیرش

## 🧪 تست API

### استفاده از کلاینت Python

```python
from client import UniversityPredictionClient

# ایجاد کلاینت
client = UniversityPredictionClient("http://localhost:8000")

# پیش‌بینی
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
# بررسی سلامت
curl -X GET "http://localhost:8000/health"

# پیش‌بینی
curl -X POST "http://localhost:8000/predict" \
     -H "Content-Type: application/json" \
     -d '{
       "reshte": "riazi",
       "sahmie": "m1",
       "rotbe": 1000,
       "threshold": 0.5
     }'
```

### استفاده با JavaScript

```javascript
// پیش‌بینی با fetch API
const response = await fetch("http://localhost:8000/predict", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    reshte: "riazi",
    sahmie: "m1",
    rotbe: 1000,
    threshold: 0.5,
  }),
});

const data = await response.json();
console.log(data);
```

## 🔒 امنیت

- API از CORS پشتیبانی می‌کند
- تمام ورودی‌ها توسط Pydantic اعتبارسنجی می‌شوند
- خطاها به‌طور مناسب مدیریت می‌شوند

## 🐛 مدیریت خطا

### کدهای وضعیت HTTP

- `200`: موفقیت‌آمیز
- `404`: مدل یافت نشد
- `422`: خطای اعتبارسنجی ورودی
- `500`: خطای داخلی سرور

### فرمت پاسخ خطا

```json
{
  "detail": "توضیح خطا"
}
```

## 🚀 استقرار Production

### با Docker

```dockerfile
FROM python:3.9

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD ["uvicorn", "api:app", "--host", "0.0.0.0", "--port", "8000"]
```

### با Docker Compose

```yaml
version: "3.8"
services:
  api:
    build: .
    ports:
      - "8000:8000"
    environment:
      - ENV=production
```

### تنظیمات Production

```python
# در api.py برای production
if __name__ == "__main__":
    uvicorn.run(
        "api:app",
        host="0.0.0.0",
        port=8000,
        reload=False,  # غیرفعال در production
        log_level="warning"  # کاهش logs
    )
```

## 🔧 تنظیمات

### تغییر پورت

```python
uvicorn.run("api:app", port=9000)
```

### تنظیم CORS

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # فقط دامنه‌های مشخص
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
```

## 📊 مانیتورینگ

### لاگ‌ها

API از uvicorn logging استفاده می‌کند:

```python
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
```

### متریک‌ها

می‌توانید middleware برای جمع‌آوری آمار اضافه کنید:

```python
import time
from fastapi import Request

@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    response.headers["X-Process-Time"] = str(process_time)
    return response
```

## 🤝 مشارکت

برای بهبود API:

1. ویژگی‌های جدید اضافه کنید
2. تست‌های بیشتر بنویسید
3. مستندات را به‌روزرسانی کنید
4. عملکرد را بهینه‌سازی کنید

## 📝 لیسانس

این پروژه تحت لیسانس MIT منتشر شده است.
