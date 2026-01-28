/**
 * User Model
 * Handles all database operations related to users
 */

const db = require('../config/database');
const bcrypt = require('bcrypt');

class User {
    /**
     * Create a new user
     * @param {string} name - User's full name
     * @param {string} email - User's email
     * @param {string} password - Plain text password (will be hashed)
     * @param {string} role - User role (admin/user)
     * @returns {Promise<Object>} Created user object
     */
    static async create(name, email, password, role = 'user') {
        // Hash password before storing
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const [result] = await db.execute(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, hashedPassword, role]
        );
        
        return this.findById(result.insertId);
    }

    /**
     * Find user by email
     * @param {string} email - User's email
     * @returns {Promise<Object|null>} User object or null
     */
    static async findByEmail(email) {
        const [rows] = await db.execute(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        return rows.length > 0 ? rows[0] : null;
    }

    /**
     * Find user by ID
     * @param {number} id - User's ID
     * @returns {Promise<Object|null>} User object or null
     */
    static async findById(id) {
        const [rows] = await db.execute(
            'SELECT id, name, email, role, status, created_at FROM users WHERE id = ?',
            [id]
        );
        return rows.length > 0 ? rows[0] : null;
    }

    /**
     * Verify password
     * @param {string} plainPassword - Plain text password
     * @param {string} hashedPassword - Hashed password from database
     * @returns {Promise<boolean>} True if password matches
     */
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    /**
     * Get all users (for admin)
     * @returns {Promise<Array>} Array of user objects
     */
    static async findAll() {
        const [rows] = await db.execute(
            'SELECT id, name, email, role, status, created_at FROM users ORDER BY created_at DESC'
        );
        return rows;
    }

    /**
     * Update user profile (name, email)
     * @param {number} id - User ID
     * @param {string} name - New name
     * @param {string} email - New email
     * @returns {Promise<Object>} Updated user object
     */
    static async updateProfile(id, name, email) {
        await db.execute(
            'UPDATE users SET name = ?, email = ? WHERE id = ?',
            [name, email, id]
        );
        return this.findById(id);
    }

    /**
     * Update user password
     * @param {number} id - User ID
     * @param {string} newPassword - New plain text password
     * @returns {Promise<boolean>} True if updated
     */
    static async updatePassword(id, newPassword) {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const [result] = await db.execute(
            'UPDATE users SET password = ? WHERE id = ?',
            [hashedPassword, id]
        );
        return result.affectedRows > 0;
    }

    /**
     * Update user (admin only)
     * @param {number} id - User ID
     * @param {string} name - User name
     * @param {string} email - User email
     * @param {string} role - User role
     * @param {string} status - User status
     * @returns {Promise<Object>} Updated user object
     */
    static async update(id, name, email, role, status) {
        await db.execute(
            'UPDATE users SET name = ?, email = ?, role = ?, status = ? WHERE id = ?',
            [name, email, role, status, id]
        );
        return this.findById(id);
    }

    /**
     * Ban/Unban user
     * @param {number} id - User ID
     * @param {string} status - 'active' or 'banned'
     * @returns {Promise<boolean>} True if updated
     */
    static async updateStatus(id, status) {
        const [result] = await db.execute(
            'UPDATE users SET status = ? WHERE id = ?',
            [status, id]
        );
        return result.affectedRows > 0;
    }

    /**
     * Delete user
     * @param {number} id - User ID
     * @returns {Promise<boolean>} True if deleted
     */
    static async delete(id) {
        const [result] = await db.execute(
            'DELETE FROM users WHERE id = ?',
            [id]
        );
        return result.affectedRows > 0;
    }
}

module.exports = User;
