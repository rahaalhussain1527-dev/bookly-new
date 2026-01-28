/**
 * Books Controller
 * Handles books listing page (all books with filters)
 */

const Book = require('../models/Book');

// Display all books page
const getAllBooks = async (req, res) => {
    try {
        const category = req.query.category || '';
        
        // Get all books
        let books = await Book.findAll();
        
        // Filter by category if provided
        if (category) {
            books = books.filter(book => 
                book.category.toLowerCase() === category.toLowerCase()
            );
        }
        
        // Get unique categories for filter
        const allBooks = await Book.findAll();
        const categories = [...new Set(allBooks.map(book => book.category))];
        
        res.render('all-books', {
            title: 'Tüm Kitaplar',
            books: books,
            categories: categories,
            selectedCategory: category,
            user: req.session.user || null
        });
        
    } catch (error) {
        console.error('Error fetching books:', error);
        res.render('all-books', {
            title: 'Tüm Kitaplar',
            books: [],
            categories: [],
            selectedCategory: '',
            user: req.session.user || null,
            error: 'Kitaplar yüklenirken hata oluştu'
        });
    }
};

module.exports = {
    getAllBooks
};
