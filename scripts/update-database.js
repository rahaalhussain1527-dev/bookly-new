/**
 * Update Database Script
 * Adds status column to users table
 */

require('dotenv').config();
const mysql = require('mysql2/promise');

async function updateDatabase() {
    let connection;
    
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            port: process.env.DB_PORT || 3306
        });
        
        console.log('✅ Connected to MySQL server');
        
        await connection.query('USE express');
        console.log('📄 Using database: express');
        
        // Check if column exists
        const [columns] = await connection.query(
            "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = 'express' AND TABLE_NAME = 'users' AND COLUMN_NAME = 'status'"
        );
        
        if (columns.length === 0) {
            console.log('🔧 Adding status column...');
            await connection.query(
                "ALTER TABLE users ADD COLUMN status ENUM('active', 'banned') DEFAULT 'active'"
            );
            console.log('✅ Status column added');
        } else {
            console.log('✅ Status column already exists');
        }
        
        // Update existing users
        await connection.query("UPDATE users SET status = 'active' WHERE status IS NULL");
        console.log('✅ Updated existing users');
        
        console.log('\n✅ Database update completed successfully!');
        
        await connection.end();
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Database update failed!');
        console.error('Error:', error.message);
        
        if (connection) {
            await connection.end();
        }
        process.exit(1);
    }
}

updateDatabase();
