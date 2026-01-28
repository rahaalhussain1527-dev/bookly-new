/**
 * Create Admin User Script
 * Creates a new admin user directly
 * Usage: node scripts/create-admin-user.js
 */

require('dotenv').config();
const User = require('../models/User');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function question(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

async function createAdmin() {
    try {
        console.log('=== إنشاء مستخدم أدمن جديد ===\n');
        
        const name = await question('الاسم الكامل: ');
        const email = await question('البريد الإلكتروني: ');
        const password = await question('كلمة المرور (6 أحرف على الأقل): ');
        
        if (!name || !email || !password) {
            console.error('❌ جميع الحقول مطلوبة!');
            rl.close();
            process.exit(1);
        }
        
        if (password.length < 6) {
            console.error('❌ كلمة المرور يجب أن تكون 6 أحرف على الأقل!');
            rl.close();
            process.exit(1);
        }
        
        // Check if email exists
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            console.log(`\n⚠️  المستخدم موجود بالفعل. جارٍ تحديثه إلى أدمن...`);
            // Update to admin
            const db = require('../config/database');
            await db.execute(
                'UPDATE users SET role = ? WHERE email = ?',
                ['admin', email]
            );
            console.log(`✅ تم تحديث "${name}" إلى أدمن بنجاح!`);
        } else {
            // Create new admin user
            await User.create(name, email, password, 'admin');
            console.log(`\n✅ تم إنشاء مستخدم الأدمن "${name}" بنجاح!`);
        }
        
        console.log('\n📋 معلومات الدخول:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`البريد الإلكتروني: ${email}`);
        console.log(`كلمة المرور: ${password}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('\n🔗 رابط الدخول: http://localhost:3000/login');
        
        rl.close();
        process.exit(0);
        
    } catch (error) {
        console.error('❌ خطأ:', error.message);
        rl.close();
        process.exit(1);
    }
}

createAdmin();
