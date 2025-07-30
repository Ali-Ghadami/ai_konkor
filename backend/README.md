# AI Konkor Backend

پروژه بک‌اند سیستم مشاوره تحصیلی هوش مصنوعی کنکور با استفاده از Node.js، Express و MongoDB

## 📁 ساختار پروژه

```
backend/
├── controllers/          # کنترلرهای درخواست‌ها
│   ├── authController.js     # مدیریت احراز هویت
│   ├── personalityController.js  # مدیریت تست شخصیت‌شناسی
│   ├── adminController.js    # پنل مدیریت ادمین
│   └── aiController.js      # اتصال به مدل هوش مصنوعی
├── models/               # مدل‌های دیتابیس
│   ├── User.js              # مدل کاربران
│   ├── AiAnalysis.js        # مدل تحلیل‌های AI
│   ├── PersonalityQuestion.js  # مدل سوالات
│   └── PersonalityAnswer.js    # مدل پاسخ‌ها
├── routes/               # مسیرهای API
│   ├── authRoutes.js        # مسیرهای احراز هویت
│   ├── personalityRoutes.js # مسیرهای تست شخصیت
│   ├── adminRoutes.js       # مسیرهای ادمین
│   └── aiRoutes.js          # مسیرهای هوش مصنوعی
├── middleware/           # میدلور ها
│   ├── authMiddleware.js    # احراز هویت کاربر
│   └── adminMiddleware.js   # احراز هویت ادمین
├── config/               # کانفیگ‌ها
├── utils/                # توابع کمکی
├── server.js             # فایل اصلی سرور
├── package.json          # وابستگی‌ها و اسکریپت‌ها
└── .env                  # متغیرهای محیطی
```

## 🚀 نصب و راه‌اندازی

### 1. کلون کردن پروژه

```bash
git clone <repository-url>
cd ai_konkor/backend
```

### 2. نصب وابستگی‌ها

```bash
npm install
```

### 3. تنظیم متغیرهای محیطی

فایل `.env` را ویرایش کنید:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai_konkor
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
AI_API_URL=http://localhost:8000
ADMIN_EMAIL=admin@example.com
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

### 4. راه‌اندازی MongoDB

MongoDB را روی سیستم خود نصب و راه‌اندازی کنید.

### 5. اجرای سرور

```bash
# حالت توسعه
npm run dev

# حالت تولید
npm start
```

سرور روی پورت 5000 اجرا خواهد شد: `http://localhost:5000`

## 📋 API Documentation

### احراز هویت (Authentication)

#### ثبت‌نام

```
POST /api/auth/register
Content-Type: application/json

{
  "first_name": "علی",
  "last_name": "احمدی",
  "birth_year": 1385,
  "grade_level": "دوازدهم",
  "field_of_study": "ریاضی",
  "quota": "منطقه 1",
  "phone_number": "09123456789",
  "password": "123456",
  "address": "تهران",
  "school_name": "شهید بهشتی"
}
```

#### ورود

```
POST /api/auth/login
Content-Type: application/json

{
  "phone_number": "09123456789",
  "password": "123456"
}
```

### تست شخصیت‌شناسی (Personality Test)

#### دریافت سوالات

```
GET /api/personality/questions
Authorization: Bearer <token>
```

#### ثبت پاسخ

```
POST /api/personality/answer
Authorization: Bearer <token>
Content-Type: application/json

{
  "question_id": "question_id_here",
  "answer": "پاسخ کاربر"
}
```

#### ثبت چندین پاسخ

```
POST /api/personality/answers
Authorization: Bearer <token>
Content-Type: application/json

{
  "answers": [
    {
      "question_id": "question_id_1",
      "answer": "پاسخ اول"
    },
    {
      "question_id": "question_id_2",
      "answer": "پاسخ دوم"
    }
  ]
}
```

#### دریافت پاسخ‌های کاربر

```
GET /api/personality/my-answers
Authorization: Bearer <token>
```

### تحلیل هوش مصنوعی (AI Analysis)

#### ارسال رتبه برای تحلیل

```
POST /api/ai/analyze
Authorization: Bearer <token>
Content-Type: application/json

{
  "rotbe": 5000,
  "threshold": 0.5
}
```

#### دریافت تاریخچه تحلیل‌ها

```
GET /api/ai/analyses
Authorization: Bearer <token>
```

#### دریافت یک تحلیل خاص

```
GET /api/ai/analyses/:id
Authorization: Bearer <token>
```

#### حذف تحلیل

```
DELETE /api/ai/analyses/:id
Authorization: Bearer <token>
```

#### بررسی وضعیت API مدل

```
GET /api/ai/health
Authorization: Bearer <token>
```

### پنل ادمین (Admin Panel)

#### ورود ادمین

```
POST /api/admin/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123",
  "email": "admin@example.com"
}
```

**پاسخ:**

```json
{
  "success": true,
  "message": "ورود ادمین با موفقیت انجام شد",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "username": "admin",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

#### ایجاد سوال

```
POST /api/admin/questions
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "question_text": "متن سوال",
  "question_type": "multiple_choice",
  "options": ["گزینه 1", "گزینه 2", "گزینه 3"]
}
```

#### دریافت تمام سوالات

```
GET /api/admin/questions
Authorization: Bearer <admin_token>
```

#### ویرایش سوال

```
PUT /api/admin/questions/:id
Authorization: Bearer <admin_token>
```

#### حذف سوال

```
DELETE /api/admin/questions/:id
Authorization: Bearer <admin_token>
```

## 🛡️ امنیت

- **رمزگذاری رمز عبور**: با استفاده از bcrypt
- **احراز هویت**: JWT Token برای کاربران و ادمین
- **دسترسی ادمین**: احراز هویت جداگانه با اطلاعات .env
- **محدودیت درخواست**: Rate limiting
- **CORS**: کنترل دسترسی cross-origin
- **Helmet**: امنیت HTTP headers

## 🗄️ مدل‌های دیتابیس

### User (کاربران)

- اطلاعات شخصی دانش‌آموزان
- مقطع و رشته تحصیلی
- سهمیه و منطقه

### PersonalityQuestion (سوالات شخصیت‌شناسی)

- متن سوال
- نوع سوال (چندگزینه‌ای / تشریحی)
- گزینه‌های پاسخ

### PersonalityAnswer (پاسخ‌های شخصیت‌شناسی)

- پاسخ‌های کاربران به سوالات
- ارتباط با کاربر و سوال

### AiAnalysis (تحلیل‌های هوش مصنوعی)

- رتبه ارسالی کاربر
- نتیجه تحلیل AI به صورت JSON
- تاریخچه تحلیل‌ها

## 🔗 اتصال به مدل هوش مصنوعی

بک‌اند به API مدل ماشین لرنینگ در آدرس `http://localhost:8000` متصل می‌شود.

### endpoint های مورد استفاده:

- `POST /predict`: ارسال داده‌ها برای تحلیل
- `GET /health`: بررسی وضعیت سلامت API

### نحوه کار:

1. کاربر رتبه خود را ارسال می‌کند
2. اطلاعات کاربر (رشته، سهمیه) از دیتابیس دریافت می‌شود
3. داده‌ها به فرمت مناسب تبدیل شده و به مدل ارسال می‌شود
4. نتیجه JSON در دیتابیس ذخیره می‌شود

## 🛠️ تکنولوژی‌های استفاده شده

- **Node.js**: Runtime محیط اجرا
- **Express.js**: فریمورک وب
- **MongoDB**: پایگاه داده NoSQL
- **Mongoose**: ODM برای MongoDB
- **JWT**: احراز هویت
- **bcryptjs**: رمزگذاری رمز عبور
- **Axios**: HTTP client برای اتصال به API
- **Helmet**: امنیت HTTP
- **CORS**: کنترل دسترسی
- **Express Rate Limit**: محدودیت درخواست

## 📝 متغیرهای محیطی

```env
NODE_ENV=development          # محیط اجرا
PORT=5000                    # پورت سرور
MONGODB_URI=mongodb://...    # آدرس MongoDB
JWT_SECRET=secret_key        # کلید JWT
JWT_EXPIRE=7d               # مدت انقضای token
AI_API_URL=http://localhost:8000  # آدرس API مدل هوش مصنوعی
ADMIN_EMAIL=admin@example.com     # ایمیل ادمین
ADMIN_USERNAME=admin              # نام کاربری ادمین
ADMIN_PASSWORD=admin123           # رمز عبور ادمین
```

## 🚀 نحوه تست API ها

### تست ورود کاربر:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone_number": "09123456789", "password": "123456"}'
```

### تست ورود ادمین:

```bash
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123", "email": "admin@example.com"}'
```

### تست تحلیل AI:

```bash
curl -X POST http://localhost:5000/api/ai/analyze \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"rotbe": 5000, "threshold": 0.5}'
```

## 🤝 مشارکت

برای مشارکت در پروژه:

1. Fork کنید
2. Branch جدید بسازید (`git checkout -b feature/AmazingFeature`)
3. تغییرات را commit کنید (`git commit -m 'Add some AmazingFeature'`)
4. به branch خود push کنید (`git push origin feature/AmazingFeature`)
5. Pull Request باز کنید

## 📄 لایسنس

این پروژه تحت لایسنس MIT منتشر شده است.

## 📞 پشتیبانی

برای سوالات و پشتیبانی، با ما تماس بگیرید.
