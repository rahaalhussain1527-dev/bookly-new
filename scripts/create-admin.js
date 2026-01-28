/**
 * Helper script to create or promote a user to admin
 * Usage: node scripts/create-admin.js <email>
 */

require('dotenv').config();
const db = require('../config/database');

async function createAdmin() {
    const email = process.argv[2];
    
    if (!email) {
        console.error('Usage: node scripts/create-admin.js <email>');
        console.error('Example: node scripts/create-admin.js admin@library.com');
        process.exit(1);
    }
    
    try {
        // Check if user exists
        const [users] = await db.execute(
            'SELECT id, name, email, role FROM users WHERE email = ?',
            [email]
        );
        
        if (users.length === 0) {
            console.error(`User with email "${email}" not found.`);
            console.error('Please register the user first through the web interface.');
            process.exit(1);
        }
        
        const user = users[0];
        
        if (user.role === 'admin') {
            console.log(`User "${user.name}" (${email}) is already an admin.`);
            process.exit(0);
        }
        
        // Promote to admin
        await db.execute(
            'UPDATE users SET role = ? WHERE email = ?',
            ['admin', email]
        );
        
        console.log(`✓ Successfully promoted "${user.name}" (${email}) to admin.`);
        console.log('You can now login with this account to access admin features.');
        
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
    
    process.exit(0);
}

createAdmin();
