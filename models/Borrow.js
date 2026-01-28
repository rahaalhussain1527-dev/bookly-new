/**
 * Borrow Model
 * Handles all database operations related to book borrowing
 */

const db = require('../config/database');

class Borrow {
    /**
     * Create a new borrow record
     * @param {number} userId - User ID
     * @param {number} bookId - Book ID
     * @param {Date} borrowDate - Borrow date
     * @returns {Promise<Object>} Created borrow object
     */
    static async create(userId, bookId, borrowDate) {
        const [result] = await db.execute(
            'INSERT INTO borrows (user_id, book_id, borrow_date, status) VALUES (?, ?, ?, ?)',
            [userId, bookId, borrowDate, 'borrowed']
        );
        
        return this.findById(result.insertId);
    }

    /**
     * Find borrow by ID
     * @param {number} id - Borrow ID
     * @returns {Promise<Object|null>} Borrow object or null
     */
    static async findById(id) {
        const [rows] = await db.execute(
            `SELECT b.*, u.name as user_name, u.email as user_email, 
                    bk.title as book_title, bk.author as book_author 
             FROM borrows b
             JOIN users u ON b.user_id = u.id
             JOIN books bk ON b.book_id = bk.id
             WHERE b.id = ?`,
            [id]
        );
        return rows.length > 0 ? rows[0] : null;
    }

    /**
     * Get all borrows for a specific user
     * @param {number} userId - User ID
     * @returns {Promise<Array>} Array of borrow objects
     */
    static async findByUserId(userId) {
        const [rows] = await db.execute(
            `SELECT b.*, bk.title, bk.author, bk.category 
             FROM borrows b
             JOIN books bk ON b.book_id = bk.id
             WHERE b.user_id = ? 
             ORDER BY b.borrow_date DESC`,
            [userId]
        );
        return rows;
    }

    /**
     * Get all borrows (for admin)
     * @returns {Promise<Array>} Array of all borrow objects
     */
    static async findAll() {
        const [rows] = await db.execute(
            `SELECT b.*, u.name as user_name, u.email as user_email, 
                    bk.title as book_title, bk.author as book_author 
             FROM borrows b
             JOIN users u ON b.user_id = u.id
             JOIN books bk ON b.book_id = bk.id
             ORDER BY b.borrow_date DESC`
        );
        return rows;
    }

    /**
     * Get active borrows for a book
     * @param {number} bookId - Book ID
     * @returns {Promise<Array>} Array of active borrow objects
     */
    static async findActiveByBookId(bookId) {
        const [rows] = await db.execute(
            'SELECT * FROM borrows WHERE book_id = ? AND status = ?',
            [bookId, 'borrowed']
        );
        return rows;
    }

    /**
     * Return a borrowed book
     * @param {number} id - Borrow ID
     * @param {Date} returnDate - Return date
     * @returns {Promise<Object>} Updated borrow object
     */
    static async return(id, returnDate) {
        await db.execute(
            'UPDATE borrows SET return_date = ?, status = ? WHERE id = ?',
            [returnDate, 'returned', id]
        );
        
        return this.findById(id);
    }

    /**
     * Check if user has already borrowed this book (and not returned)
     * @param {number} userId - User ID
     * @param {number} bookId - Book ID
     * @returns {Promise<boolean>} True if already borrowed
     */
    static async isAlreadyBorrowed(userId, bookId) {
        const [rows] = await db.execute(
            'SELECT * FROM borrows WHERE user_id = ? AND book_id = ? AND status = ?',
            [userId, bookId, 'borrowed']
        );
        return rows.length > 0;
    }
}

module.exports = Borrow;
