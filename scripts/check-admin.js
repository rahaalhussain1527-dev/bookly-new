/**
 * Check Admin User Info
 * Shows admin login credentials
 */

require('dotenv').config();
const db = require('../config/database');

async function checkAdmin() {
    try {
        const [users] = await db.execute(
            'SELECT id, name, email, role FROM users WHERE role = ? LIMIT 1',
            ['admin']
        );
        
        if (users.length > 0) {
            console.log('\n✅ Admin kullanıcı bulundu:');
            console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
            console.log('E-posta:', users[0].email);
            console.log('Ad:', users[0].name);
            console.log('Rol:', users[0].role);
            console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
            console.log('\n📋 Varsayılan Şifre: admin123');
            console.log('🔗 Giriş Linki: http://localhost:3000/login');
            console.log('\n⚠️  Not: Şifreyi ilk girişten sonra değiştirmeyi unutmayın!');
        } else {
            console.log('\n❌ Admin kullanıcı bulunamadı.');
            console.log('Lütfen şu komutu çalıştırın:');
            console.log('npm run create-default-admin');
        }
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Hata:', error.message);
        process.exit(1);
    }
}

checkAdmin();
