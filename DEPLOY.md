# دليل رفع الموقع على الإنترنت 🚀

هذا الدليل يوضح كيفية رفع موقع إدارة المكتبة على الإنترنت.

## الخيارات المتاحة للاستضافة

### 1. **Render.com** (موصى به - مجاني) ⭐
- استضافة مجانية لـ Node.js
- قاعدة بيانات MySQL مجانية
- سهولة في الإعداد
- رابط: https://render.com

### 2. **Railway.app** (موصى به - مجاني)
- استضافة مجانية مع قاعدة بيانات
- سهولة في الإعداد
- رابط: https://railway.app

### 3. **Heroku** (مدفوع بعد التجربة المجانية)
- استضافة مشهورة
- يحتاج بطاقة ائتمانية

### 4. **DigitalOcean** (مدفوع)
- VPS كامل التحكم
- من $5/شهر

---

## الطريقة الأولى: رفع على Render.com (الأسهل) 🎯

### الخطوة 1: إعداد قاعدة البيانات على Render

1. سجل حساب على https://render.com
2. اذهب إلى **Dashboard** → **New** → **PostgreSQL** (أو MySQL إذا متوفر)
3. اختر **Free** plan
4. اكتب اسم قاعدة البيانات (مثلاً: `bookly_db`)
5. انقر **Create Database**
6. انتظر حتى يتم إنشاء قاعدة البيانات
7. انسخ معلومات الاتصال:
   - **Host**
   - **Port**
   - **Database Name**
   - **User**
   - **Password**

### الخطوة 2: رفع الكود على GitHub

1. أنشئ حساب على https://github.com
2. أنشئ مستودع جديد (New Repository)
3. ارفع الكود:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

### الخطوة 3: رفع التطبيق على Render

1. في Render Dashboard → **New** → **Web Service**
2. اربط المستودع من GitHub
3. الإعدادات:
   - **Name**: `bookly-library`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: `Free`

4. أضف متغيرات البيئة (Environment Variables):
   ```
   DB_HOST=your-db-host-from-render
   DB_USER=your-db-user
   DB_PASSWORD=your-db-password
   DB_NAME=your-db-name
   DB_PORT=5432
   PORT=10000
   NODE_ENV=production
   SESSION_SECRET=your-random-secret-key-here-change-this
   ```

5. انقر **Create Web Service**
6. انتظر حتى يتم البناء والرفع

### الخطوة 4: إعداد قاعدة البيانات

1. بعد رفع التطبيق، افتح **Shell** في Render
2. أو استخدم أي أداة اتصال بـ MySQL (مثل phpMyAdmin أو MySQL Workbench)
3. قم بتشغيل ملف `database.sql` لإنشاء الجداول

### الخطوة 5: إنشاء حساب Admin

1. افتح الموقع من الرابط الذي أعطاك إياه Render
2. سجل حساب جديد من صفحة التسجيل
3. استخدم Render Shell أو قاعدة البيانات مباشرة لتغيير `role` إلى `admin`:
   ```sql
   UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
   ```

---

## الطريقة الثانية: رفع على Railway.app 🚂

### الخطوة 1: رفع الكود

1. سجل على https://railway.app
2. انقر **New Project** → **Deploy from GitHub repo**
3. اختر المستودع
4. Railway سيكتشف تلقائياً أنه Node.js

### الخطوة 2: إضافة قاعدة بيانات MySQL

1. في المشروع → **New** → **Database** → **MySQL**
2. Railway سينشئ قاعدة بيانات تلقائياً

### الخطوة 3: إعداد متغيرات البيئة

1. اذهب إلى **Variables** في المشروع
2. أضف:
   ```
   DB_HOST=${{MySQL.MYSQLHOST}}
   DB_USER=${{MySQL.MYSQLUSER}}
   DB_PASSWORD=${{MySQL.MYSQLPASSWORD}}
   DB_NAME=${{MySQL.MYSQLDATABASE}}
   DB_PORT=${{MySQL.MYSQLPORT}}
   PORT=${{PORT}}
   NODE_ENV=production
   SESSION_SECRET=your-random-secret-key-here
   ```

### الخطوة 4: إعداد قاعدة البيانات

1. استخدم Railway CLI أو MySQL Workbench للاتصال
2. قم بتشغيل `database.sql`

---

## الطريقة الثالثة: رفع على VPS (DigitalOcean/Vultr) 💻

### المتطلبات:
- VPS مع Ubuntu/Debian
- Node.js و MySQL مثبتين

### الخطوة 1: رفع الملفات

```bash
# على السيرفر
cd /var/www
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git bookly
cd bookly
npm install
```

### الخطوة 2: إعداد قاعدة البيانات

```bash
mysql -u root -p
CREATE DATABASE express;
USE express;
SOURCE database.sql;
exit;
```

### الخطوة 3: إعداد .env

```bash
nano .env
# أضف معلومات قاعدة البيانات
```

### الخطوة 4: استخدام PM2 لتشغيل التطبيق

```bash
npm install -g pm2
pm2 start server.js --name bookly
pm2 save
pm2 startup
```

### الخطوة 5: إعداد Nginx كـ Reverse Proxy

```bash
sudo apt install nginx
sudo nano /etc/nginx/sites-available/bookly
```

أضف:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/bookly /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## ملاحظات مهمة ⚠️

### 1. تحديث app.js للـ HTTPS (في الإنتاج)

في `app.js`، غيّر:
```javascript
cookie: {
    secure: true, // تغيير من false إلى true
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
}
```

### 2. SESSION_SECRET

استخدم مفتاح عشوائي قوي:
```bash
# في Terminal
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. قاعدة البيانات

- تأكد من تشغيل `database.sql` قبل استخدام الموقع
- أنشئ حساب admin بعد التسجيل الأول

### 4. الأمان

- لا ترفع ملف `.env` على GitHub
- استخدم HTTPS في الإنتاج
- غيّر `SESSION_SECRET` إلى قيمة عشوائية

---

## استكشاف الأخطاء 🔧

### المشكلة: قاعدة البيانات لا تتصل
- تحقق من معلومات الاتصال في متغيرات البيئة
- تأكد من أن قاعدة البيانات تعمل
- تحقق من Firewall/Security Groups

### المشكلة: الموقع لا يعمل
- تحقق من Logs في لوحة التحكم
- تأكد من أن PORT صحيح
- تحقق من أن `npm start` يعمل محلياً

### المشكلة: الجلسات لا تعمل
- تأكد من `SESSION_SECRET` موجود
- في HTTPS، تأكد من `secure: true`

---

## روابط مفيدة 🔗

- [Render Documentation](https://render.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [DigitalOcean Tutorials](https://www.digitalocean.com/community/tags/node-js)

---

## الدعم 💬

إذا واجهت مشاكل، تحقق من:
1. Logs في لوحة التحكم
2. متغيرات البيئة
3. اتصال قاعدة البيانات
4. أن الملفات مرفوعة بشكل صحيح

