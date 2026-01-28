/**
 * Profile Controller
 * Handles user profile management (update name, email, password)
 */

const User = require('../models/User');

// Display profile page
const getProfile = async (req, res) => {
    try {
        const userId = req.session.userId;
        const user = await User.findById(userId);
        
        if (!user) {
            req.session.error = 'Kullanıcı bulunamadı';
            return res.redirect('/');
        }
        
        // Ensure status exists (for old users)
        if (!user.status) {
            user.status = 'active';
        }
        
        res.render('profile', {
            title: 'Profilim',
            user: req.session.user || null,
            profileUser: user,
            error: req.session.error || null,
            success: req.session.success || null
        });
        
        // Clear flash messages
        req.session.error = null;
        req.session.success = null;
        
    } catch (error) {
        console.error('Error loading profile:', error);
        req.session.error = 'Profil yüklenirken hata oluştu';
        res.redirect('/');
    }
};

// Handle update profile (name, email)
const postUpdateProfile = async (req, res) => {
    try {
        const userId = req.session.userId;
        const { name, email } = req.body;
        
        // Validation
        if (!name || !email) {
            req.session.error = 'Ad ve e-posta zorunludur';
            return res.redirect('/profile');
        }
        
        // Check if email is already taken by another user
        const existingUser = await User.findByEmail(email);
        if (existingUser && existingUser.id !== userId) {
            req.session.error = 'Bu e-posta zaten kayıtlı';
            return res.redirect('/profile');
        }
        
        // Update profile
        await User.updateProfile(userId, name, email);
        
        // Update session
        req.session.user.name = name;
        req.session.user.email = email;
        
        req.session.success = 'Profil başarıyla güncellendi!';
        res.redirect('/profile');
        
    } catch (error) {
        console.error('Error updating profile:', error);
        req.session.error = 'Profil güncellenirken hata oluştu';
        res.redirect('/profile');
    }
};

// Handle update password
const postUpdatePassword = async (req, res) => {
    try {
        const userId = req.session.userId;
        const { currentPassword, newPassword, confirmPassword } = req.body;
        
        // Validation
        if (!currentPassword || !newPassword || !confirmPassword) {
            req.session.error = 'All password fields are required';
            return res.redirect('/profile');
        }
        
        if (newPassword.length < 6) {
            req.session.error = 'New password must be at least 6 characters';
            return res.redirect('/profile');
        }
        
        if (newPassword !== confirmPassword) {
            req.session.error = 'New passwords do not match';
            return res.redirect('/profile');
        }
        
        // Get user to verify current password
        const user = await User.findByEmail(req.session.user.email);
        if (!user) {
            req.session.error = 'Kullanıcı bulunamadı';
            return res.redirect('/profile');
        }
        
        // Verify current password
        const isValidPassword = await User.verifyPassword(currentPassword, user.password);
        if (!isValidPassword) {
            req.session.error = 'Mevcut şifre yanlış';
            return res.redirect('/profile');
        }
        
        // Update password
        await User.updatePassword(userId, newPassword);
        
        req.session.success = 'Şifre başarıyla güncellendi!';
        res.redirect('/profile');
        
    } catch (error) {
        console.error('Error updating password:', error);
        req.session.error = 'Şifre güncellenirken hata oluştu';
        res.redirect('/profile');
    }
};

module.exports = {
    getProfile,
    postUpdateProfile,
    postUpdatePassword
};
