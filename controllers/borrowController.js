/**
 * Borrow Controller
 * Handles book borrowing and returning operations
 */

const Book = require('../models/Book');
const Borrow = require('../models/Borrow');

// Display borrow book page
const getBorrowBook = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id);
        
        // Get book details
        const book = await Book.findById(bookId);
        if (!book) {
            req.session.error = 'Kitap bulunamadı';
            return res.redirect('/');
        }
        
        // Check if book is available
        if (!book.available) {
            req.session.error = 'Bu kitap şu anda müsait değil';
            return res.redirect(`/books/${bookId}`);
        }
        
        // Check if user has already borrowed this book
        const alreadyBorrowed = await Borrow.isAlreadyBorrowed(req.session.userId, bookId);
        if (alreadyBorrowed) {
            req.session.error = 'Bu kitabı zaten ödünç aldınız';
            return res.redirect(`/books/${bookId}`);
        }
        
        res.render('borrow-book', {
            title: 'Kitap Ödünç Al',
            book: book,
            user: req.session.user || null
        });
        
    } catch (error) {
        console.error('Error loading borrow page:', error);
        req.session.error = 'Sayfa yüklenirken hata oluştu';
        res.redirect('/');
    }
};

// Handle borrow book form submission
const postBorrowBook = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id);
        const userId = req.session.userId;
        
        // Get book details
        const book = await Book.findById(bookId);
        if (!book) {
            req.session.error = 'Kitap bulunamadı';
            return res.redirect('/');
        }
        
        // Check if book is available
        if (!book.available) {
            req.session.error = 'Bu kitap şu anda müsait değil';
            return res.redirect(`/books/${bookId}`);
        }
        
        // Check if user has already borrowed this book
        const alreadyBorrowed = await Borrow.isAlreadyBorrowed(userId, bookId);
        if (alreadyBorrowed) {
            req.session.error = 'Bu kitabı zaten ödünç aldınız';
            return res.redirect(`/books/${bookId}`);
        }
        
        // Create borrow record
        const borrowDate = new Date();
        await Borrow.create(userId, bookId, borrowDate);
        
        // Update book availability
        await Book.updateAvailability(bookId, false);
        
        req.session.success = 'Kitap başarıyla ödünç alındı!';
        res.redirect('/my-books');
        
    } catch (error) {
        console.error('Error borrowing book:', error);
        req.session.error = 'Kitap ödünç alınırken hata oluştu';
        res.redirect(`/books/${req.params.id}`);
    }
};

// Display user's borrowed books page
const getMyBooks = async (req, res) => {
    try {
        const userId = req.session.userId;
        
        // Get all borrows for this user
        const borrows = await Borrow.findByUserId(userId);
        
        res.render('my-books', {
            title: 'Ödünç Aldığım Kitaplar',
            borrows: borrows,
            user: req.session.user || null,
            error: req.session.error || null,
            success: req.session.success || null
        });
        
        // Clear flash messages
        req.session.error = null;
        req.session.success = null;
        
    } catch (error) {
        console.error('Error fetching user books:', error);
        req.session.error = 'Kitaplarınız yüklenirken hata oluştu';
        res.redirect('/');
    }
};

// Handle return book
const postReturnBook = async (req, res) => {
    try {
        const borrowId = parseInt(req.params.id);
        const userId = req.session.userId;
        
        // Get borrow details
        const borrow = await Borrow.findById(borrowId);
        if (!borrow) {
            req.session.error = 'Ödünç kaydı bulunamadı';
            return res.redirect('/my-books');
        }
        
        // Check if user owns this borrow
        if (borrow.user_id !== userId) {
            req.session.error = 'Yetkisiz erişim';
            return res.redirect('/my-books');
        }
        
        // Check if already returned
        if (borrow.status === 'returned') {
            req.session.error = 'Bu kitap zaten iade edilmiş';
            return res.redirect('/my-books');
        }
        
        // Return the book
        const returnDate = new Date();
        await Borrow.return(borrowId, returnDate);
        
        // Update book availability
        await Book.updateAvailability(borrow.book_id, true);
        
        req.session.success = 'Kitap başarıyla iade edildi!';
        res.redirect('/my-books');
        
    } catch (error) {
        console.error('Error returning book:', error);
        req.session.error = 'Kitap iade edilirken hata oluştu';
        res.redirect('/my-books');
    }
};

module.exports = {
    getBorrowBook,
    postBorrowBook,
    getMyBooks,
    postReturnBook
};
