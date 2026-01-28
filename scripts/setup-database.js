/**
 * Database Setup Script
 * Creates database and tables automatically
 * Run: node scripts/setup-database.js
 */

require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setupDatabase() {
    let connection;
    
    try {
        // Connect without specifying database (to create it if needed)
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            port: process.env.DB_PORT || 3306,
            multipleStatements: true
        });
        
        console.log('✅ Connected to MySQL server');
        
        // Read SQL file
        const sqlFile = path.join(__dirname, '..', 'database.sql');
        const sql = fs.readFileSync(sqlFile, 'utf8');
        
        console.log('📄 Reading database.sql...');
        
        // Execute SQL
        console.log('🔧 Creating database and tables...');
        await connection.query(sql);
        
        console.log('✅ Database setup completed successfully!');
        console.log('\n📚 Sample books have been added.');
        console.log('\nNext steps:');
        console.log('1. Register a user at http://localhost:3000/register');
        console.log('2. Run: npm run create-admin <email>');
        console.log('3. Login and start using the system!');
        
        await connection.end();
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Database setup failed!');
        console.error('Error:', error.message);
        
        if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error('\n⚠️  Access denied. Please check:');
            console.error('   - MySQL username and password in .env file');
        } else if (error.code === 'ECONNREFUSED') {
            console.error('\n⚠️  Cannot connect to MySQL. Please check:');
            console.error('   - MySQL server is running (XAMPP/WAMP)');
            console.error('   - MySQL port is correct (default: 3306)');
        } else if (error.code === 'ER_DB_CREATE_EXISTS') {
            console.error('\n⚠️  Database already exists. This is OK.');
            console.error('   Trying to create tables only...');
            // Try to create tables only
            try {
                await connection.query('USE express');
                const sqlFile = path.join(__dirname, '..', 'database.sql');
                let sql = fs.readFileSync(sqlFile, 'utf8');
                // Remove CREATE DATABASE line
                sql = sql.replace(/CREATE DATABASE.*?;/gi, '');
                sql = sql.replace(/USE express;/gi, '');
                await connection.query(sql);
                console.log('✅ Tables created successfully!');
                await connection.end();
                process.exit(0);
            } catch (err2) {
                console.error('Error creating tables:', err2.message);
            }
        }
        
        if (connection) {
            await connection.end();
        }
        process.exit(1);
    }
}

setupDatabase();
