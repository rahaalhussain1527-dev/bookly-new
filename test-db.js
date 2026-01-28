/**
 * Quick database connection test
 * Run: node test-db.js
 */

require('dotenv').config();
const db = require('./config/database');

async function testConnection() {
    try {
        console.log('Testing database connection...');
        console.log('Host:', process.env.DB_HOST || 'localhost');
        console.log('Database:', process.env.DB_NAME || 'express');
        console.log('User:', process.env.DB_USER || 'root');
        
        const [rows] = await db.execute('SELECT 1 as test');
        console.log('✅ Database connection successful!');
        console.log('Test query result:', rows);
        
        // Try to query books table
        try {
            const [books] = await db.execute('SELECT COUNT(*) as count FROM books');
            console.log('✅ Books table exists. Count:', books[0].count);
        } catch (err) {
            console.error('❌ Books table error:', err.message);
            console.error('   Please run database.sql to create tables');
        }
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Database connection failed!');
        console.error('Error:', error.message);
        console.error('\nPlease check:');
        console.error('1. MySQL server is running (XAMPP/WAMP)');
        console.error('2. Database "express" exists');
        console.error('3. .env file has correct credentials');
        process.exit(1);
    }
}

testConnection();
