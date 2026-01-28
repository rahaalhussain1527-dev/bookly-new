/**
 * Authentication Middleware
 * Protects routes that require user login
 */

// Check if user is authenticated (logged in)
const requireAuth = async (req, res, next) => {
    if (req.session && req.session.userId) {
        // Check if user is banned
        const User = require('../models/User');
        try {
            const user = await User.findById(req.session.userId);
            if (user && user.status === 'banned') {
                // User is banned, destroy session and redirect
                req.session.destroy(() => {
                    res.redirect('/login?error=banned');
                });
                return;
            }
        } catch (error) {
            console.error('Error checking user status:', error);
        }
        // User is logged in and not banned, proceed to next middleware
        next();
    } else {
        // User is not logged in, redirect to login page
        req.session.error = 'Bu sayfaya erişmek için lütfen giriş yapın';
        res.redirect('/login');
    }
};

// Check if user is admin
const requireAdmin = (req, res, next) => {
    if (req.session && req.session.userId && req.session.role === 'admin') {
        // User is admin, proceed to next middleware
        next();
    } else {
        // User is not admin, redirect to home
        req.session.error = 'Erişim reddedildi. Yönetici yetkisi gereklidir.';
        res.redirect('/');
    }
};

module.exports = {
    requireAuth,
    requireAdmin
};
