/**
 * About Model
 * Handles all database operations related to About page content
 */

const db = require('../config/database');

class About {
    /**
     * Get all about content sections
     * @returns {Promise<Array>} Array of about content objects
     */
    static async findAll() {
        const [rows] = await db.execute(
            'SELECT * FROM about_content ORDER BY display_order ASC'
        );
        return rows;
    }

    /**
     * Get about content by section key
     * @param {string} sectionKey - Section key (mission, features, etc.)
     * @returns {Promise<Object|null>} About content object or null
     */
    static async findByKey(sectionKey) {
        const [rows] = await db.execute(
            'SELECT * FROM about_content WHERE section_key = ?',
            [sectionKey]
        );
        return rows.length > 0 ? rows[0] : null;
    }

    /**
     * Get about content by ID
     * @param {number} id - Content ID
     * @returns {Promise<Object|null>} About content object or null
     */
    static async findById(id) {
        const [rows] = await db.execute(
            'SELECT * FROM about_content WHERE id = ?',
            [id]
        );
        return rows.length > 0 ? rows[0] : null;
    }

    /**
     * Create new about content section
     * @param {string} sectionKey - Section key
     * @param {string} title - Section title
     * @param {string} content - Section content
     * @param {number} displayOrder - Display order
     * @returns {Promise<Object>} Created content object
     */
    static async create(sectionKey, title, content, displayOrder = 0) {
        const [result] = await db.execute(
            'INSERT INTO about_content (section_key, title, content, display_order) VALUES (?, ?, ?, ?)',
            [sectionKey, title, content, displayOrder]
        );
        return this.findById(result.insertId);
    }

    /**
     * Update about content
     * @param {number} id - Content ID
     * @param {string} title - Section title
     * @param {string} content - Section content
     * @param {number} displayOrder - Display order
     * @returns {Promise<Object>} Updated content object
     */
    static async update(id, title, content, displayOrder) {
        await db.execute(
            'UPDATE about_content SET title = ?, content = ?, display_order = ? WHERE id = ?',
            [title, content, displayOrder, id]
        );
        return this.findById(id);
    }

    /**
     * Delete about content
     * @param {number} id - Content ID
     * @returns {Promise<boolean>} True if deleted
     */
    static async delete(id) {
        const [result] = await db.execute(
            'DELETE FROM about_content WHERE id = ?',
            [id]
        );
        return result.affectedRows > 0;
    }
}

module.exports = About;
