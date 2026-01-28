/**
 * About Controller
 * Handles about page display and management (CRUD for admin)
 */

const About = require('../models/About');

// Display about page (public)
const getAbout = async (req, res) => {
    try {
        const sections = await About.findAll();
        
        // Organize sections by key for easy access in view
        const sectionsMap = {};
        sections.forEach(section => {
            sectionsMap[section.section_key] = section;
        });
        
        res.render('about', {
            title: 'Hakkımızda',
            user: req.session.user || null,
            sections: sections,
            sectionsMap: sectionsMap
        });
    } catch (error) {
        console.error('Error loading about page:', error);
        res.render('about', {
            title: 'Hakkımızda',
            user: req.session.user || null,
            sections: [],
            sectionsMap: {}
        });
    }
};

// Display about management page (admin only)
const getManageAbout = async (req, res) => {
    try {
        const sections = await About.findAll();
        
        res.render('admin-about', {
            title: 'Hakkımızda Yönetimi',
            user: req.session.user || null,
            sections: sections,
            error: req.session.error || null,
            success: req.session.success || null
        });
        
        // Clear flash messages
        req.session.error = null;
        req.session.success = null;
        
    } catch (error) {
        console.error('Error loading about management:', error);
        req.session.error = 'Sayfa yüklenirken hata oluştu';
        res.redirect('/admin/dashboard');
    }
};

// Handle create about section (admin)
const postCreateAbout = async (req, res) => {
    try {
        const { section_key, title, content, display_order } = req.body;
        
        // Validation
        if (!section_key || !title || !content) {
            req.session.error = 'Bölüm anahtarı, başlık ve içerik zorunludur';
            return res.redirect('/admin/about');
        }
        
        // Check if section key already exists
        const existing = await About.findByKey(section_key);
        if (existing) {
            req.session.error = 'Bu bölüm anahtarı zaten kullanılıyor';
            return res.redirect('/admin/about');
        }
        
        // Create section
        await About.create(section_key, title, content, parseInt(display_order) || 0);
        
        req.session.success = 'Bölüm başarıyla oluşturuldu';
        res.redirect('/admin/about');
        
    } catch (error) {
        console.error('Error creating about section:', error);
        req.session.error = 'Bölüm oluşturulurken hata oluştu';
        res.redirect('/admin/about');
    }
};

// Handle update about section (admin)
const postUpdateAbout = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { title, content, display_order } = req.body;
        
        // Validation
        if (!title || !content) {
            req.session.error = 'Başlık ve içerik zorunludur';
            return res.redirect('/admin/about');
        }
        
        // Update section
        await About.update(id, title, content, parseInt(display_order) || 0);
        
        req.session.success = 'Bölüm başarıyla güncellendi';
        res.redirect('/admin/about');
        
    } catch (error) {
        console.error('Error updating about section:', error);
        req.session.error = 'Bölüm güncellenirken hata oluştu';
        res.redirect('/admin/about');
    }
};

// Handle delete about section (admin)
const postDeleteAbout = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        
        // Delete section
        const deleted = await About.delete(id);
        
        if (deleted) {
            req.session.success = 'Bölüm başarıyla silindi';
        } else {
            req.session.error = 'Bölüm bulunamadı';
        }
        
        res.redirect('/admin/about');
        
    } catch (error) {
        console.error('Error deleting about section:', error);
        req.session.error = 'Bölüm silinirken hata oluştu';
        res.redirect('/admin/about');
    }
};

module.exports = {
    getAbout,
    getManageAbout,
    postCreateAbout,
    postUpdateAbout,
    postDeleteAbout
};
