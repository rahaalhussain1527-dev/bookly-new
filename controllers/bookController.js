/**
 * Book Controller
 * Handles book-related operations (CRUD for admin, details for all)
 */

const Book = require('../models/Book');
const Borrow = require('../models/Borrow');

// Display book details page
const getBookDetails = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id);
        
        // Get book details
        const book = await Book.findById(bookId);
        if (!book) {
            req.session.error = 'Kitap bulunamadı';
            return res.redirect('/');
        }
        
        // Check if user has already borrowed this book
        let alreadyBorrowed = false;
        if (req.session.userId) {
            alreadyBorrowed = await Borrow.isAlreadyBorrowed(req.session.userId, bookId);
        }
        
        res.render('book-details', {
            title: book.title,
            book: book,
            user: req.session.user || null,
            alreadyBorrowed: alreadyBorrowed
        });
        
    } catch (error) {
        console.error('Error fetching book details:', error);
        req.session.error = 'Kitap detayları yüklenirken hata oluştu';
        res.redirect('/');
    }
};

// Display books management page (Admin only)
const getBooks = async (req, res) => {
    try {
        const books = await Book.findAll();
        
        res.render('books', {
            title: 'Kitap Yönetimi',
            books: books,
            user: req.session.user || null,
            error: req.session.error || null,
            success: req.session.success || null
        });
        
        // Clear flash messages
        req.session.error = null;
        req.session.success = null;
        
    } catch (error) {
        console.error('Error fetching books:', error);
        req.session.error = 'Kitaplar yüklenirken hata oluştu';
        res.redirect('/admin/dashboard');
    }
};

// Handle create book form submission
const postCreateBook = async (req, res) => {
    try {
        const { title, author, category, available } = req.body;
        
        // Validation
        if (!title || !author || !category) {
            req.session.error = 'Kitap adı, yazar ve kategori zorunludur';
            return res.redirect('/admin/books');
        }
        
        // Convert available checkbox to boolean
        const isAvailable = available === 'on' || available === true;
        
        // Create book
        await Book.create(title, author, category, isAvailable);
        
        req.session.success = 'Kitap başarıyla oluşturuldu';
        res.redirect('/admin/books');
        
    } catch (error) {
        console.error('Error creating book:', error);
        req.session.error = 'Kitap oluşturulurken hata oluştu';
        res.redirect('/admin/books');
    }
};

// Handle update book form submission
const postUpdateBook = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id);
        const { title, author, category, available } = req.body;
        
        // Validation
        if (!title || !author || !category) {
            req.session.error = 'Kitap adı, yazar ve kategori zorunludur';
            return res.redirect('/admin/books');
        }
        
        // Convert available checkbox to boolean
        const isAvailable = available === 'on' || available === true;
        
        // Update book
        await Book.update(bookId, title, author, category, isAvailable);
        
        req.session.success = 'Kitap başarıyla güncellendi';
        res.redirect('/admin/books');
        
    } catch (error) {
        console.error('Error updating book:', error);
        req.session.error = 'Kitap güncellenirken hata oluştu';
        res.redirect('/admin/books');
    }
};

// Handle delete book
const postDeleteBook = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id);
        
        // Delete book
        const deleted = await Book.delete(bookId);
        
        if (deleted) {
            req.session.success = 'Kitap başarıyla silindi';
        } else {
            req.session.error = 'Kitap bulunamadı';
        }
        
        res.redirect('/admin/books');
        
    } catch (error) {
        console.error('Error deleting book:', error);
        req.session.error = 'Kitap silinirken hata oluştu';
        res.redirect('/admin/books');
    }
};

module.exports = {
    getBookDetails,
    getBooks,
    postCreateBook,
    postUpdateBook,
    postDeleteBook
};
