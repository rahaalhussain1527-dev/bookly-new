# 🚀 دليل رفع الموقع على Hostinger

## ⚠️ ملاحظة مهمة

Hostinger يدعم Node.js في:
- **VPS Hosting** (موصى به) ✅
- **Cloud Hosting** (بعض الخطط) ✅
- **Shared Hosting** (غير مدعوم عادة) ❌

---

## الطريقة الأولى: Hostinger VPS (الأفضل) 🎯

### المتطلبات:
- اشتراك VPS من Hostinger
- معرفة أساسية بـ Linux/SSH

### الخطوة 1: الاتصال بـ VPS

1. من لوحة تحكم Hostinger → **VPS** → انسخ معلومات SSH:
   - IP Address
   - Username
   - Password (أو SSH Key)

2. استخدم **PuTTY** (Windows) أو **Terminal** (Mac/Linux):
   ```bash
   ssh username@your-vps-ip
   ```

### الخطوة 2: تثبيت Node.js و MySQL

```bash
# تحديث النظام
sudo apt update && sudo apt upgrade -y

# تثبيت Node.js (v18)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# التحقق من التثبيت
node --version
npm --version

# تثبيت MySQL
sudo apt install mysql-server -y

# تأمين MySQL
sudo mysql_secure_installation
```

### الخطوة 3: إعداد قاعدة البيانات

```bash
# تسجيل الدخول إلى MySQL
sudo mysql -u root -p

# في MySQL:
CREATE DATABASE express;
CREATE USER 'bookly_user'@'localhost' IDENTIFIED BY 'your-strong-password';
GRANT ALL PRIVILEGES ON express.* TO 'bookly_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### الخطوة 4: رفع الملفات

#### الطريقة 1: استخدام Git (موصى به)

```bash
# على VPS
cd /var/www
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git bookly
cd bookly
npm install
```

#### الطريقة 2: استخدام FTP/SFTP

1. استخدم **FileZilla** أو **WinSCP**
2. اربط بـ VPS:
   - Host: `sftp://your-vps-ip`
   - Username: `your-username`
   - Password: `your-password`
   - Port: `22`
3. ارفع جميع الملفات إلى `/var/www/bookly`

### الخطوة 5: إعداد ملف .env

```bash
cd /var/www/bookly
nano .env
```

أضف:
```
DB_HOST=localhost
DB_USER=bookly_user
DB_PASSWORD=your-strong-password
DB_NAME=express
DB_PORT=3306
PORT=3000
NODE_ENV=production
SESSION_SECRET=your-random-secret-key-here
```

احفظ الملف: `Ctrl+X` → `Y` → `Enter`

### الخطوة 6: إعداد قاعدة البيانات

```bash
cd /var/www/bookly
mysql -u bookly_user -p express < database.sql
```

أو يدوياً:
```bash
mysql -u bookly_user -p express
# ثم قم بتشغيل محتوى database.sql
```

### الخطوة 7: تثبيت PM2 لتشغيل التطبيق

```bash
# تثبيت PM2
sudo npm install -g pm2

# تشغيل التطبيق
cd /var/www/bookly
pm2 start server.js --name bookly

# حفظ الإعدادات
pm2 save

# تفعيل PM2 عند إعادة التشغيل
pm2 startup
# اتبع التعليمات التي تظهر
```

### الخطوة 8: إعداد Nginx كـ Reverse Proxy

```bash
# تثبيت Nginx
sudo apt install nginx -y

# إنشاء ملف الإعدادات
sudo nano /etc/nginx/sites-available/bookly
```

أضف هذا المحتوى:
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

تفعيل الموقع:
```bash
sudo ln -s /etc/nginx/sites-available/bookly /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### الخطوة 9: إعداد SSL (HTTPS) مجاناً

```bash
# تثبيت Certbot
sudo apt install certbot python3-certbot-nginx -y

# الحصول على شهادة SSL
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# اتبع التعليمات
# Certbot سيقوم بتحديث Nginx تلقائياً
```

### الخطوة 10: إنشاء حساب Admin

```bash
# افتح الموقع من المتصفح
# سجل حساب جديد
# ثم في MySQL:
mysql -u bookly_user -p express
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
EXIT;
```

---

## الطريقة الثانية: Hostinger Cloud Hosting (إذا كان يدعم Node.js) ☁️

### الخطوة 1: التحقق من دعم Node.js

1. من لوحة تحكم Hostinger → **Advanced** → **Node.js**
2. إذا كان متوفراً، اتبع الخطوات التالية

### الخطوة 2: رفع الملفات عبر File Manager

1. من لوحة التحكم → **File Manager**
2. ارفع جميع الملفات إلى المجلد الرئيسي أو مجلد فرعي
3. **لا ترفع** `node_modules` (سيتم تثبيتها تلقائياً)

### الخطوة 3: إعداد Node.js في لوحة التحكم

1. اذهب إلى **Node.js** في لوحة التحكم
2. اختر **Node.js Version** (18.x أو أحدث)
3. **Application Root**: اختر المجلد الذي رفعت فيه الملفات
4. **Application URL**: اختر النطاق الفرعي أو المجلد
5. **Application Startup File**: `server.js`
6. **Environment Variables**: أضف:
   ```
   DB_HOST=localhost
   DB_USER=your-db-user
   DB_PASSWORD=your-db-password
   DB_NAME=your-db-name
   DB_PORT=3306
   PORT=3000
   NODE_ENV=production
   SESSION_SECRET=your-random-secret-key
   ```

### الخطوة 4: إعداد قاعدة البيانات

1. من لوحة التحكم → **MySQL Databases**
2. أنشئ قاعدة بيانات جديدة
3. أنشئ مستخدم جديد واربطه بقاعدة البيانات
4. استخدم **phpMyAdmin** لاستيراد `database.sql`

### الخطوة 5: تحديث app.js للـ HTTPS

في ملف `app.js`، تأكد من:
```javascript
cookie: {
    secure: true, // true في الإنتاج
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
}
```

---

## الطريقة الثالثة: استخدام Hostinger + Render (هجين) 🔄

إذا كان Hostinger لا يدعم Node.js في خطتك:

1. **استخدم Hostinger** لقاعدة البيانات فقط:
   - أنشئ قاعدة بيانات MySQL
   - انسخ معلومات الاتصال

2. **استخدم Render/Railway** للتطبيق:
   - ارفع التطبيق على Render (مجاني)
   - استخدم معلومات قاعدة بيانات Hostinger في Environment Variables

**مثال Environment Variables في Render:**
```
DB_HOST=your-hostinger-db-host
DB_USER=your-hostinger-db-user
DB_PASSWORD=your-hostinger-db-password
DB_NAME=your-hostinger-db-name
DB_PORT=3306
```

---

## 🔧 إدارة التطبيق بعد الرفع

### إعادة تشغيل التطبيق (VPS):
```bash
pm2 restart bookly
```

### عرض Logs:
```bash
pm2 logs bookly
```

### تحديث الكود:
```bash
cd /var/www/bookly
git pull
npm install
pm2 restart bookly
```

### إيقاف التطبيق:
```bash
pm2 stop bookly
```

### بدء التطبيق:
```bash
pm2 start bookly
```

---

## 🔒 الأمان

### 1. تحديث app.js للـ HTTPS:
```javascript
cookie: {
    secure: true, // true في الإنتاج
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
}
```

### 2. Firewall:
```bash
# فتح المنافذ المطلوبة فقط
sudo ufw allow 22/tcp   # SSH
sudo ufw allow 80/tcp   # HTTP
sudo ufw allow 443/tcp  # HTTPS
sudo ufw enable
```

### 3. تحديث النظام:
```bash
sudo apt update && sudo apt upgrade -y
```

---

## 🐛 استكشاف الأخطاء

### المشكلة: التطبيق لا يعمل
```bash
# تحقق من PM2
pm2 status
pm2 logs bookly

# تحقق من Nginx
sudo nginx -t
sudo systemctl status nginx
```

### المشكلة: قاعدة البيانات لا تتصل
```bash
# تحقق من MySQL
sudo systemctl status mysql

# اختبر الاتصال
mysql -u bookly_user -p express
```

### المشكلة: الموقع لا يفتح
- تحقق من Firewall
- تحقق من DNS (إذا كنت تستخدم domain)
- تحقق من Nginx logs: `sudo tail -f /var/log/nginx/error.log`

---

## 📝 ملاحظات مهمة

1. **VPS**: يحتاج معرفة بـ Linux و SSH
2. **Cloud Hosting**: أسهل لكن قد لا يدعم Node.js في جميع الخطط
3. **الطريقة الهجينة**: استخدم Hostinger للقاعدة بيانات + Render للتطبيق (أسهل)
4. **SSL**: استخدم Let's Encrypt (مجاني) للحصول على HTTPS
5. **النسخ الاحتياطي**: قم بعمل نسخة احتياطية من قاعدة البيانات بانتظام

---

## 🎯 التوصية

**إذا كنت مبتدئ**: استخدم **الطريقة الثالثة** (Hostinger للقاعدة بيانات + Render للتطبيق)

**إذا كان لديك VPS**: استخدم **الطريقة الأولى** (VPS كامل)

---

## 📞 الدعم

- Hostinger Support: من لوحة التحكم
- PM2 Documentation: https://pm2.keymetrics.io
- Nginx Documentation: https://nginx.org/en/docs/

---

**بالتوفيق! 🚀**

