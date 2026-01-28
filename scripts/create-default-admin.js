/**
 * Create Default Admin User
 * Creates a default admin user with predefined credentials
 * Usage: node scripts/create-default-admin.js
 */

require('dotenv').config();
const User = require('../models/User');

async function createDefaultAdmin() {
    try {
        const name = 'Admin User';
        const email = 'admin@library.com';
        const password = 'admin123';
        
        console.log('=== إنشاء مستخدم الأدمن الافتراضي ===\n');
        
        // Check if user exists
        const existingUser = await User.findByEmail(email);
        
        if (existingUser) {
            // Update to admin
            const db = require('../config/database');
            await db.execute(
                'UPDATE users SET role = ? WHERE email = ?',
                ['admin', email]
            );
            console.log('✅ تم تحديث المستخدم إلى أدمن');
        } else {
            // Create new admin user
            await User.create(name, email, password, 'admin');
            console.log('✅ تم إنشاء مستخدم الأدمن بنجاح!');
        }
        
        console.log('\n📋 معلومات الدخول:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`البريد الإلكتروني: ${email}`);
        console.log(`كلمة المرور: ${password}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('\n🔗 رابط الدخول: http://localhost:3000/login');
        console.log('\n⚠️  تحذير: يرجى تغيير كلمة المرور بعد أول دخول!');
        
        process.exit(0);
        
    } catch (error) {
        console.error('❌ خطأ:', error.message);
        process.exit(1);
    }
}

createDefaultAdmin();
