## تشغيل مشروع المكتبة من الصفر (على جهاز جديد)

هذا الملف يشرح خطوة‑ب‑خطوة كيف تشغّل المشروع على جهاز جديد، وكيف تسجّل الدخول كـ **أدمن**.

### 1. المتطلبات

- Node.js
- MySQL (أو XAMPP مع MySQL)
- Git (اختياري، لو ستعمل Clone للمشروع)

### 2. تنزيل المشروع

احفظ المشروع في المسار مثل:

```bash
c:\xampp\htdocs\Bookly
```

ثم من PowerShell:

```bash
cd c:\xampp\htdocs\Bookly
npm install
```

### 3. إعداد قاعدة البيانات تلقائياً

1. شغّل MySQL (من XAMPP أو MySQL Server).
2. تأكد أن ملف `.env` مضبوط (انظر الخطوة 4).
3. من نفس مجلد المشروع شغّل الأوامر التالية بالترتيب:

```bash
npm run setup-db
npm run update-db
npm run setup-about
```

هذه الأوامر تقوم بـ:
- إنشاء قاعدة بيانات باسم `express`
- إنشاء الجداول الأساسية (`users`, `books`, `borrows`)
- إضافة عمود `status` للمستخدمين (للحظر)
- إنشاء جدول `about_content` لمحتوى صفحة `Hakkımızda`

> ملاحظة: لا تحاول كتابة أوامر SQL مثل `UPDATE users ...` مباشرة داخل PowerShell، هذه أوامر خاصة بـ MySQL فقط.

### 4. إعداد ملف البيئة `.env`

لو لم يكن لديك `.env`، انسخ من المثال:

```bash
copy .env.example .env
```

ثم افتح ملف `.env` وعدّل القيم حسب جهازك، مثلاً إذا كنت تستخدم XAMPP:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=express
DB_PORT=3306
SESSION_SECRET=any-secret-key
PORT=3000
```

### 5. إنشاء مستخدم أدمن (Admin)

عندك أكثر من طريقة، اختر الأسهل لك:

#### الطريقة 1 (أسهل): إنشاء أدمن افتراضي تلقائياً

من مجلد المشروع:

```bash
cd c:\xampp\htdocs\Bookly
npm run create-default-admin
```

سيتم إنشاء مستخدم أدمن جاهز بهذه البيانات:

- **البريد**: `admin@library.com`
- **كلمة المرور**: `admin123`

بعدها ادخل من المتصفح إلى:

```text
http://localhost:3000/login
```

واستخدم بيانات الأدمن السابقة.

#### الطريقة 2: إنشاء أدمن تفاعلي عبر سكربت

لو تريد تحديد البريد وكلمة المرور بنفسك:

```bash
npm run create-admin-user
```

سيسألك في التيرمنل عن:
- الاسم
- البريد
- كلمة المرور
وسيتم إنشاؤه مباشرة كأدمن.

#### الطريقة 3: ترقية مستخدم عادي إلى أدمن

1. أولاً سجّل مستخدم جديد من صفحة التسجيل:

```text
http://localhost:3000/register
```

2. بعد التسجيل، من التيرمنل (PowerShell) في مجلد المشروع:

```bash
npm run create-admin your-email@example.com
```

استبدل `your-email@example.com` ببريد المستخدم الذي سجلته.

> **هام**: لا تكتب أمر `UPDATE users ...` داخل PowerShell، هذا ما سبب لك الخطأ السابق. استخدم السكربت `npm run create-admin` أو phpMyAdmin فقط.

### 6. تشغيل المشروع

بعد إنهاء كل ما سبق:

```bash
cd c:\xampp\htdocs\Bookly
npm start
```

ثم افتح في المتصفح:

```text
http://localhost:3000
```

### 7. ملخص روابط الأدمن المهمة

- تسجيل الدخول: `http://localhost:3000/login`
- لوحة التحكم (Admin Dashboard): `http://localhost:3000/admin/dashboard`
- إدارة الكتب: `http://localhost:3000/admin/books`
- إدارة المستخدمين: `http://localhost:3000/admin/users`
- إدارة صفحة Hakkımızda: `http://localhost:3000/admin/about`

