/**
 * Auth Controller
 * Handles user registration and login
 */

const User = require('../models/User');

// Display registration page
const getRegister = (req, res) => {
    // If already logged in, redirect to home
    if (req.session && req.session.userId) {
        return res.redirect('/');
    }
    
    res.render('register', {
        title: 'Kayıt Ol',
        error: req.session.error || null,
        success: req.session.success || null
    });
    
    // Clear flash messages
    req.session.error = null;
    req.session.success = null;
};

// Handle registration form submission
const postRegister = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;
        
        // Validation
        if (!name || !email || !password || !confirmPassword) {
            req.session.error = 'Tüm alanlar zorunludur';
            return res.redirect('/register');
        }
        
        if (password !== confirmPassword) {
            req.session.error = 'Şifreler eşleşmiyor';
            return res.redirect('/register');
        }
        
        if (password.length < 6) {
            req.session.error = 'Şifre en az 6 karakter olmalıdır';
            return res.redirect('/register');
        }
        
        // Check if email already exists
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            req.session.error = 'Bu e-posta zaten kayıtlı';
            return res.redirect('/register');
        }
        
        // Create new user
        const user = await User.create(name, email, password, 'user');
        
        req.session.success = 'Kayıt başarılı! Lütfen giriş yapın.';
        res.redirect('/login');
        
    } catch (error) {
        console.error('Registration error:', error);
        req.session.error = 'Kayıt başarısız. Lütfen tekrar deneyin.';
        res.redirect('/register');
    }
};

// Display login page
const getLogin = (req, res) => {
    // If already logged in, redirect to home
    if (req.session && req.session.userId) {
        return res.redirect('/');
    }
    
    // Check for banned user error from query string
    const bannedError = req.query.error === 'banned' ? 'Hesabınız yasaklanmıştır. Lütfen yönetici ile iletişime geçin.' : null;
    
    res.render('login', {
        title: 'Giriş Yap',
        error: bannedError || req.session.error || null,
        success: req.session.success || null
    });
    
    // Clear flash messages
    req.session.error = null;
    req.session.success = null;
};

// Handle login form submission
const postLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Validation
        if (!email || !password) {
            req.session.error = 'E-posta ve şifre zorunludur';
            return res.redirect('/login');
        }
        
        // Find user by email
        const user = await User.findByEmail(email);
        if (!user) {
            req.session.error = 'Geçersiz e-posta veya şifre';
            return res.redirect('/login');
        }
        
        // Verify password
        const isValidPassword = await User.verifyPassword(password, user.password);
        if (!isValidPassword) {
            req.session.error = 'Geçersiz e-posta veya şifre';
            return res.redirect('/login');
        }
        
        // Successful login - clear any previous error messages
        req.session.error = null;
        req.session.success = null;

        // Create session
        req.session.userId = user.id;
        req.session.user = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        };
        req.session.role = user.role;
        
        // Redirect based on role
        if (user.role === 'admin') {
            res.redirect('/admin/dashboard');
        } else {
            res.redirect('/');
        }
        
    } catch (error) {
        console.error('Login error:', error);
        req.session.error = 'Giriş başarısız. Lütfen tekrar deneyin.';
        res.redirect('/login');
    }
};

// Handle logout
const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Logout error:', err);
        }
        res.redirect('/');
    });
};

module.exports = {
    getRegister,
    postRegister,
    getLogin,
    postLogin,
    logout
};
