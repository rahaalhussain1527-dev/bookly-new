/**
 * Express Application Setup
 * Main application configuration and middleware setup
 */

const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

// Import routes
const routes = require('./routes');

// Create Express app
const app = express();

// Set view engine to EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware for parsing form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'your-secret-key-change-this',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production', // true in production (HTTPS), false in development
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Make session data available to all views (flash-style for error/success)
app.use((req, res, next) => {
    // Ensure session exists
    if (!req.session) {
        req.session = {};
    }

    // Current user
    res.locals.user = req.session.user || null;

    // Flash messages: read once then clear
    res.locals.error = req.session.error || null;
    res.locals.success = req.session.success || null;
    req.session.error = null;
    req.session.success = null;

    next();
});

// Use routes
app.use('/', routes);

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', {
        title: 'Sayfa Bulunamadı',
        user: req.session.user || null
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).render('500', {
        title: 'Sunucu Hatası',
        user: req.session.user || null,
        error: err.message
    });
});

module.exports = app;
