# دليل سريع للرفع على Render.com 🚀

## الخطوات (10 دقائق)

### 1. إعداد قاعدة البيانات (2 دقيقة)
1. اذهب إلى https://render.com وسجل حساب
2. **Dashboard** → **New** → **PostgreSQL** (Free)
3. انسخ: Host, Port, Database, User, Password

### 2. رفع الكود على GitHub (3 دقائق)
```bash
git init
git add .
git commit -m "Deploy to production"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 3. رفع التطبيق (3 دقائق)
1. Render → **New** → **Web Service**
2. اربط GitHub repo
3. الإعدادات:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

### 4. متغيرات البيئة (1 دقيقة)
في Render → **Environment** → أضف:
```
DB_HOST=your-host-from-step-1
DB_USER=your-user-from-step-1
DB_PASSWORD=your-password-from-step-1
DB_NAME=your-database-from-step-1
DB_PORT=5432
PORT=10000
NODE_ENV=production
SESSION_SECRET=put-random-secret-here
```

### 5. إعداد قاعدة البيانات (1 دقيقة)
- Render → Database → **Connect** → استخدم MySQL Workbench أو أي أداة
- قم بتشغيل ملف `database.sql`

### 6. إنشاء Admin
- افتح الموقع وسجل حساب
- في قاعدة البيانات:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email';
```

✅ **تم!** موقعك الآن على الإنترنت!

---

## ملاحظات
- ⚠️ لا ترفع `.env` على GitHub
- 🔑 غيّر SESSION_SECRET إلى مفتاح عشوائي
- 🔒 في الإنتاج، غيّر `secure: false` إلى `true` في `app.js` (السطر 34)

