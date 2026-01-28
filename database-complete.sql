CREATE DATABASE IF NOT EXISTS express;
USE express;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') DEFAULT 'user',
    status ENUM('active', 'banned') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS borrows (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    book_id INT NOT NULL,
    borrow_date DATE NOT NULL,
    return_date DATE DEFAULT NULL,
    status ENUM('borrowed', 'returned') DEFAULT 'borrowed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_book_id (book_id),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS about_content (
    id INT AUTO_INCREMENT PRIMARY KEY,
    section_key VARCHAR(50) UNIQUE NOT NULL,
    title VARCHAR(255) DEFAULT NULL,
    content TEXT DEFAULT NULL,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_section_key (section_key),
    INDEX idx_display_order (display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO books (title, author, category, available) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', 'Fiction', TRUE),
('To Kill a Mockingbird', 'Harper Lee', 'Fiction', TRUE),
('1984', 'George Orwell', 'Dystopian', TRUE),
('Pride and Prejudice', 'Jane Austen', 'Romance', TRUE),
('The Catcher in the Rye', 'J.D. Salinger', 'Fiction', TRUE)
ON DUPLICATE KEY UPDATE title=title;

INSERT IGNORE INTO about_content (section_key, title, content, display_order) VALUES
('mission', 'Misyonumuz', 'Kütüphanemiz, toplumun her kesimine kaliteli bilgi kaynaklarına erişim sağlamayı ve okuma kültürünü yaygınlaştırmayı amaçlamaktadır. Modern teknoloji ile geleneksel kütüphane hizmetlerini birleştirerek, kullanıcılarımıza en iyi deneyimi sunuyoruz.\n\nAmacımız, bilgiye erişimi kolaylaştırmak, öğrenmeyi teşvik etmek ve toplumun kültürel gelişimine katkıda bulunmaktır.', 1),
('features', 'Özelliklerimiz', 'Geniş Koleksiyon: Binlerce kitap ve kaynak\nKolay Arama: Hızlı ve kolay kitap arama\n7/24 Erişim: İstediğiniz zaman kitap ödünç alın\nOnline Sistem: Modern dijital platform', 2),
('services', 'Hizmetlerimiz', 'Kitap Ödünç Alma: Üyelerimiz, kütüphanemizdeki kitapları kolayca ödünç alabilir ve belirlenen süre içinde iade edebilirler.\n\nKategori Bazlı Arama: Kitapları kategorilere göre filtreleyerek istediğiniz türdeki kitapları kolayca bulabilirsiniz.\n\nKişisel Hesap Yönetimi: Ödünç aldığınız kitapları görüntüleyebilir, iade edebilir ve hesap bilgilerinizi yönetebilirsiniz.', 3),
('contact', 'İletişim', 'E-posta: info@kutuphane.com\nTelefon: +90 (212) 123 45 67\nAdres: İstanbul, Türkiye', 4);
