/**
 * Setup About Table Script
 * Creates about_content table and inserts default content
 */

require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setupAboutTable() {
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
        
        // Create table
        console.log('🔧 Creating about_content table...');
        await connection.query(`
            CREATE TABLE IF NOT EXISTS about_content (
                id INT AUTO_INCREMENT PRIMARY KEY,
                section_key VARCHAR(50) UNIQUE NOT NULL,
                title VARCHAR(255),
                content TEXT,
                display_order INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);
        
        // Insert default content
        console.log('📝 Inserting default content...');
        await connection.query(`
            INSERT IGNORE INTO about_content (section_key, title, content, display_order) VALUES
            ('mission', 'Misyonumuz', 'Kütüphanemiz, toplumun her kesimine kaliteli bilgi kaynaklarına erişim sağlamayı ve okuma kültürünü yaygınlaştırmayı amaçlamaktadır. Modern teknoloji ile geleneksel kütüphane hizmetlerini birleştirerek, kullanıcılarımıza en iyi deneyimi sunuyoruz.\\n\\nAmacımız, bilgiye erişimi kolaylaştırmak, öğrenmeyi teşvik etmek ve toplumun kültürel gelişimine katkıda bulunmaktır.', 1),
            ('features', 'Özelliklerimiz', 'Geniş Koleksiyon: Binlerce kitap ve kaynak\\nKolay Arama: Hızlı ve kolay kitap arama\\n7/24 Erişim: İstediğiniz zaman kitap ödünç alın\\nOnline Sistem: Modern dijital platform', 2),
            ('services', 'Hizmetlerimiz', 'Kitap Ödünç Alma: Üyelerimiz, kütüphanemizdeki kitapları kolayca ödünç alabilir ve belirlenen süre içinde iade edebilirler.\\n\\nKategori Bazlı Arama: Kitapları kategorilere göre filtreleyerek istediğiniz türdeki kitapları kolayca bulabilirsiniz.\\n\\nKişisel Hesap Yönetimi: Ödünç aldığınız kitapları görüntüleyebilir, iade edebilir ve hesap bilgilerinizi yönetebilirsiniz.', 3),
            ('contact', 'İletişim', 'E-posta: info@kutuphane.com\\nTelefon: +90 (212) 123 45 67\\nAdres: İstanbul, Türkiye', 4)
        `);
        
        console.log('✅ About table setup completed successfully!');
        
        await connection.end();
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Setup failed!');
        console.error('Error:', error.message);
        
        if (connection) {
            await connection.end();
        }
        process.exit(1);
    }
}

setupAboutTable();
