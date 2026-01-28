/**
 * Home Controller
 * Handles home page logic - displays enhanced homepage with sections
 */

const Book = require('../models/Book');
const Borrow = require('../models/Borrow');

// Display home page with enhanced sections
const getHome = async (req, res) => {
    try {
        // Get all books
        const allBooks = await Book.findAll();
        
        // Get available books
        const availableBooks = allBooks.filter(book => book.available);
        
        // Get latest books (last 6)
        const latestBooks = allBooks.slice(-6).reverse();
        
        // Get books by category
        const categories = [...new Set(allBooks.map(book => book.category))];
        const booksByCategory = {};
        categories.forEach(category => {
            booksByCategory[category] = allBooks.filter(book => book.category === category).slice(0, 4);
        });
        
        // Get statistics
        const totalBooks = allBooks.length;
        const totalAvailable = availableBooks.length;
        const totalCategories = categories.length;
        
        // Get recent borrows count (if user is logged in)
        let userBorrowsCount = 0;
        if (req.session.userId) {
            try {
                const borrows = await Borrow.findByUserId(req.session.userId);
                userBorrowsCount = borrows.filter(b => b.status === 'borrowed').length;
            } catch (err) {
                // Ignore error
            }
        }
        
        // Render enhanced home page
        res.render('home', {
            title: 'Ana Sayfa',
            allBooks: allBooks,
            availableBooks: availableBooks,
            latestBooks: latestBooks,
            booksByCategory: booksByCategory,
            categories: categories,
            stats: {
                totalBooks: totalBooks,
                totalAvailable: totalAvailable,
                totalCategories: totalCategories,
                userBorrowsCount: userBorrowsCount
            },
            user: req.session.user || null
        });
    } catch (error) {
        console.error('Error fetching books:', error);
        // Render page with empty data on error
        res.render('home', {
            title: 'Ana Sayfa',
            allBooks: [],
            availableBooks: [],
            latestBooks: [],
            booksByCategory: {},
            categories: [],
            stats: {
                totalBooks: 0,
                totalAvailable: 0,
                totalCategories: 0,
                userBorrowsCount: 0
            },
            user: req.session.user || null,
            error: 'Kitaplar yüklenirken hata oluştu. Lütfen veritabanı bağlantısını kontrol edin.'
        });
    }
};

module.exports = {
    getHome
};
