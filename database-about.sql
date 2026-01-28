-- Add about_content table for managing About page content
-- Run this SQL to add the table

USE express;

-- About content table: stores About page sections
CREATE TABLE IF NOT EXISTS about_content (
    id INT AUTO_INCREMENT PRIMARY KEY,
    section_key VARCHAR(50) UNIQUE NOT NULL,
    title VARCHAR(255),
    content TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default content
INSERT IGNORE INTO about_content (section_key, title, content, display_order) VALUES
('mission', 'Misyonumuz', 'Kütüphanemiz, toplumun her kesimine kaliteli bilgi kaynaklarına erişim sağlamayı ve okuma kültürünü yaygınlaştırmayı amaçlamaktadır. Modern teknoloji ile geleneksel kütüphane hizmetlerini birleştirerek, kullanıcılarımıza en iyi deneyimi sunuyoruz.\n\nAmacımız, bilgiye erişimi kolaylaştırmak, öğrenmeyi teşvik etmek ve toplumun kültürel gelişimine katkıda bulunmaktır.', 1),
('features', 'Özelliklerimiz', 'Geniş Koleksiyon: Binlerce kitap ve kaynak\nKolay Arama: Hızlı ve kolay kitap arama\n7/24 Erişim: İstediğiniz zaman kitap ödünç alın\nOnline Sistem: Modern dijital platform', 2),
('services', 'Hizmetlerimiz', 'Kitap Ödünç Alma: Üyelerimiz, kütüphanemizdeki kitapları kolayca ödünç alabilir ve belirlenen süre içinde iade edebilirler.\n\nKategori Bazlı Arama: Kitapları kategorilere göre filtreleyerek istediğiniz türdeki kitapları kolayca bulabilirsiniz.\n\nKişisel Hesap Yönetimi: Ödünç aldığınız kitapları görüntüleyebilir, iade edebilir ve hesap bilgilerinizi yönetebilirsiniz.', 3),
('contact', 'İletişim', 'E-posta: info@kutuphane.com\nTelefon: +90 (212) 123 45 67\nAdres: İstanbul, Türkiye', 4);
