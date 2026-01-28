/**
 * Admin Controller
 * Handles admin dashboard and statistics
 */

const User = require('../models/User');
const Book = require('../models/Book');
const Borrow = require('../models/Borrow');

// Display admin dashboard
const getDashboard = async (req, res) => {
    try {
        // Get statistics
        const totalUsers = (await User.findAll()).length;
        const totalBooks = (await Book.findAll()).length;
        const totalBorrows = (await Borrow.findAll()).length;
        const activeBorrows = (await Borrow.findAll()).filter(b => b.status === 'borrowed').length;
        
        // Get recent borrows
        const recentBorrows = (await Borrow.findAll()).slice(0, 5);
        
        res.render('admin-dashboard', {
            title: 'Yönetici Kontrol Paneli',
            user: req.session.user || null,
            stats: {
                totalUsers,
                totalBooks,
                totalBorrows,
                activeBorrows
            },
            recentBorrows: recentBorrows
        });
        
    } catch (error) {
        console.error('Error loading admin dashboard:', error);
        // Don't redirect - render error page instead to avoid redirect loops
        res.render('admin-dashboard', {
            title: 'Yönetici Kontrol Paneli',
            user: req.session.user || null,
            stats: {
                totalUsers: 0,
                totalBooks: 0,
                totalBorrows: 0,
                activeBorrows: 0
            },
            recentBorrows: [],
            error: 'Kontrol paneli yüklenirken hata oluştu. Lütfen veritabanı bağlantısını kontrol edin.'
        });
    }
};

module.exports = {
    getDashboard
};
