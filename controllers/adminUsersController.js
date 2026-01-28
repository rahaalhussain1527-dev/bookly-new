/**
 * Admin Users Controller
 * Handles user management for admins (view, edit, ban, delete users)
 */

const User = require('../models/User');

// Display all users (admin only)
const getUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        
        res.render('admin-users', {
            title: 'Kullanıcı Yönetimi',
            user: req.session.user || null,
            users: users,
            error: req.session.error || null,
            success: req.session.success || null
        });
        
        // Clear flash messages
        req.session.error = null;
        req.session.success = null;
        
    } catch (error) {
        console.error('Error loading users:', error);
        req.session.error = 'Kullanıcılar yüklenirken hata oluştu';
        res.redirect('/admin/dashboard');
    }
};

// Handle update user (admin)
const postUpdateUser = async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        const { name, email, role, status } = req.body;
        
        // Validation
        if (!name || !email || !role || !status) {
            req.session.error = 'Tüm alanlar zorunludur';
            return res.redirect('/admin/users');
        }
        
        // Prevent admin from banning themselves
        if (userId === req.session.userId && status === 'banned') {
            req.session.error = 'Kendinizi yasaklayamazsınız';
            return res.redirect('/admin/users');
        }
        
        // Prevent admin from removing their own admin role
        if (userId === req.session.userId && role !== 'admin') {
            req.session.error = 'Kendi yönetici rolünüzü kaldıramazsınız';
            return res.redirect('/admin/users');
        }
        
        // Check if email is already taken by another user
        const existingUser = await User.findByEmail(email);
        if (existingUser && existingUser.id !== userId) {
            req.session.error = 'Bu e-posta zaten kayıtlı';
            return res.redirect('/admin/users');
        }
        
        // Update user
        await User.update(userId, name, email, role, status);
        
        req.session.success = 'Kullanıcı başarıyla güncellendi';
        res.redirect('/admin/users');
        
    } catch (error) {
        console.error('Error updating user:', error);
        req.session.error = 'Kullanıcı güncellenirken hata oluştu';
        res.redirect('/admin/users');
    }
};

// Handle ban/unban user
const postToggleBan = async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        
        // Prevent admin from banning themselves
        if (userId === req.session.userId) {
            req.session.error = 'Kendinizi yasaklayamazsınız';
            return res.redirect('/admin/users');
        }
        
        // Get current user status
        const user = await User.findById(userId);
        if (!user) {
            req.session.error = 'Kullanıcı bulunamadı';
            return res.redirect('/admin/users');
        }
        
        // Toggle status
        const newStatus = user.status === 'banned' ? 'active' : 'banned';
        await User.updateStatus(userId, newStatus);
        
        req.session.success = `Kullanıcı başarıyla ${newStatus === 'banned' ? 'yasaklandı' : 'yasak kaldırıldı'}`;
        res.redirect('/admin/users');
        
    } catch (error) {
        console.error('Error toggling ban:', error);
        req.session.error = 'Kullanıcı durumu güncellenirken hata oluştu';
        res.redirect('/admin/users');
    }
};

// Handle delete user
const postDeleteUser = async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        
        // Prevent admin from deleting themselves
        if (userId === req.session.userId) {
            req.session.error = 'Kendinizi silemezsiniz';
            return res.redirect('/admin/users');
        }
        
        // Delete user
        const deleted = await User.delete(userId);
        
        if (deleted) {
            req.session.success = 'Kullanıcı başarıyla silindi';
        } else {
            req.session.error = 'Kullanıcı bulunamadı';
        }
        
        res.redirect('/admin/users');
        
    } catch (error) {
        console.error('Error deleting user:', error);
        req.session.error = 'Kullanıcı silinirken hata oluştu';
        res.redirect('/admin/users');
    }
};

module.exports = {
    getUsers,
    postUpdateUser,
    postToggleBan,
    postDeleteUser
};
