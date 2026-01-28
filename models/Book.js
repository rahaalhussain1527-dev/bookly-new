/**
 * Book Model
 * Handles all database operations related to books
 */

const db = require('../config/database');

class Book {
    /**
     * Create a new book
     * @param {string} title - Book title
     * @param {string} author - Book author
     * @param {string} category - Book category
     * @param {boolean} available - Availability status
     * @returns {Promise<Object>} Created book object
     */
    static async create(title, author, category, available = true) {
        const [result] = await db.execute(
            'INSERT INTO books (title, author, category, available) VALUES (?, ?, ?, ?)',
            [title, author, category, available]
        );
        
        return this.findById(result.insertId);
    }

    /**
     * Find book by ID
     * @param {number} id - Book ID
     * @returns {Promise<Object|null>} Book object or null
     */
    static async findById(id) {
        const [rows] = await db.execute(
            'SELECT * FROM books WHERE id = ?',
            [id]
        );
        return rows.length > 0 ? rows[0] : null;
    }

    /**
     * Get all books
     * @returns {Promise<Array>} Array of book objects
     */
    static async findAll() {
        const [rows] = await db.execute(
            'SELECT * FROM books ORDER BY title ASC'
        );
        return rows;
    }

    /**
     * Get available books only
     * @returns {Promise<Array>} Array of available book objects
     */
    static async findAvailable() {
        const [rows] = await db.execute(
            'SELECT * FROM books WHERE available = TRUE ORDER BY title ASC'
        );
        return rows;
    }

    /**
     * Update book
     * @param {number} id - Book ID
     * @param {string} title - Book title
     * @param {string} author - Book author
     * @param {string} category - Book category
     * @param {boolean} available - Availability status
     * @returns {Promise<Object>} Updated book object
     */
    static async update(id, title, author, category, available) {
        await db.execute(
            'UPDATE books SET title = ?, author = ?, category = ?, available = ? WHERE id = ?',
            [title, author, category, available, id]
        );
        
        return this.findById(id);
    }

    /**
     * Delete book
     * @param {number} id - Book ID
     * @returns {Promise<boolean>} True if deleted
     */
    static async delete(id) {
        const [result] = await db.execute(
            'DELETE FROM books WHERE id = ?',
            [id]
        );
        return result.affectedRows > 0;
    }

    /**
     * Update book availability
     * @param {number} id - Book ID
     * @param {boolean} available - Availability status
     * @returns {Promise<Object>} Updated book object
     */
    static async updateAvailability(id, available) {
        await db.execute(
            'UPDATE books SET available = ? WHERE id = ?',
            [available, id]
        );
        
        return this.findById(id);
    }
}

module.exports = Book;
