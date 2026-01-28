# دليل رفع الموقع على الإنترنت بالعربية 🚀

## الخطوات السريعة (Render.com) ⚡

### 1️⃣ إعداد قاعدة البيانات
- سجل على https://render.com
- **New** → **PostgreSQL** (أو MySQL)
- اختر **Free** plan
- انسخ معلومات الاتصال

### 2️⃣ رفع الكود على GitHub
```bash
git init
git add .
git commit -m "Ready to deploy"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 3️⃣ رفع التطبيق على Render
- **New** → **Web Service**
- اربط المستودع
- **Build Command**: `npm install`
- **Start Command**: `npm start`

### 4️⃣ إضافة متغيرات البيئة
في Render → **Environment**:
```
DB_HOST=your-db-host
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_NAME=your-db-name
DB_PORT=5432
PORT=10000
NODE_ENV=production
SESSION_SECRET=generate-random-key-here
```

### 5️⃣ إعداد قاعدة البيانات
- استخدم Render Shell أو MySQL Workbench
- قم بتشغيل `database.sql`

### 6️⃣ إنشاء Admin
- سجل حساب من الموقع
- في قاعدة البيانات:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```

---

## ملاحظات مهمة ⚠️

1. **لا ترفع ملف `.env`** - أضفه في `.gitignore`
2. **SESSION_SECRET**: استخدم مفتاح عشوائي قوي
3. **HTTPS**: في الإنتاج، غيّر `secure: false` إلى `true` في `app.js`
4. **قاعدة البيانات**: تأكد من تشغيل `database.sql` أولاً

---

## استكشاف الأخطاء 🔧

- **قاعدة البيانات لا تتصل**: تحقق من متغيرات البيئة
- **الموقع لا يعمل**: تحقق من Logs في Render
- **الجلسات لا تعمل**: تأكد من SESSION_SECRET

---

## روابط مفيدة 🔗
- Render: https://render.com
- Railway: https://railway.app
- GitHub: https://github.com

