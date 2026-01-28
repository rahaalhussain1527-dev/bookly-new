/**
 * Main Routes
 * Defines all application routes
 */

const express = require('express');
const router = express.Router();

// Import controllers
const homeController = require('../controllers/homeController');
const authController = require('../controllers/authController');
const bookController = require('../controllers/bookController');
const booksController = require('../controllers/booksController');
const borrowController = require('../controllers/borrowController');
const adminController = require('../controllers/adminController');
const profileController = require('../controllers/profileController');
const adminUsersController = require('../controllers/adminUsersController');
const aboutController = require('../controllers/aboutController');

// Import middleware
const { requireAuth, requireAdmin } = require('../middleware/auth');

// Home page - display list of books
router.get('/', homeController.getHome);

// Authentication routes
router.get('/register', authController.getRegister);
router.post('/register', authController.postRegister);
router.get('/login', authController.getLogin);
router.post('/login', authController.postLogin);
router.get('/logout', authController.logout);

// Book routes
router.get('/books', booksController.getAllBooks);
router.get('/books/:id', bookController.getBookDetails);

// About page
router.get('/about', aboutController.getAbout);

// About management routes (admin only)
router.get('/admin/about', requireAuth, requireAdmin, aboutController.getManageAbout);
router.post('/admin/about', requireAuth, requireAdmin, aboutController.postCreateAbout);
router.post('/admin/about/:id/update', requireAuth, requireAdmin, aboutController.postUpdateAbout);
router.post('/admin/about/:id/delete', requireAuth, requireAdmin, aboutController.postDeleteAbout);

// Profile routes (require authentication)
router.get('/profile', requireAuth, profileController.getProfile);
router.post('/profile/update', requireAuth, profileController.postUpdateProfile);
router.post('/profile/password', requireAuth, profileController.postUpdatePassword);

// Borrow routes (require authentication)
router.get('/borrow/:id', requireAuth, borrowController.getBorrowBook);
router.post('/borrow/:id', requireAuth, borrowController.postBorrowBook);
router.get('/my-books', requireAuth, borrowController.getMyBooks);
router.post('/return/:id', requireAuth, borrowController.postReturnBook);

// Admin routes (require admin role)
router.get('/admin/dashboard', requireAuth, requireAdmin, adminController.getDashboard);
router.get('/admin/books', requireAuth, requireAdmin, bookController.getBooks);
router.post('/admin/books', requireAuth, requireAdmin, bookController.postCreateBook);
router.post('/admin/books/:id/update', requireAuth, requireAdmin, bookController.postUpdateBook);
router.post('/admin/books/:id/delete', requireAuth, requireAdmin, bookController.postDeleteBook);
router.get('/admin/users', requireAuth, requireAdmin, adminUsersController.getUsers);
router.post('/admin/users/:id/update', requireAuth, requireAdmin, adminUsersController.postUpdateUser);
router.post('/admin/users/:id/ban', requireAuth, requireAdmin, adminUsersController.postToggleBan);
router.post('/admin/users/:id/delete', requireAuth, requireAdmin, adminUsersController.postDeleteUser);

module.exports = router;
