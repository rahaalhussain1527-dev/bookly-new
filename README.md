# Library Management System

A complete server-side web application built with Node.js, Express, EJS, and MySQL. This application manages library operations including user registration, book management, and borrowing functionality.

## Features

- **User Authentication**: Registration and login with session-based authentication
- **Role-Based Access**: Admin and regular user roles with different permissions
- **Book Management**: Full CRUD operations for books (Admin only)
- **Borrowing System**: Users can borrow and return books
- **Dashboard**: Admin dashboard with statistics and recent activities

## Technology Stack

- **Backend**: Node.js with Express.js
- **Template Engine**: EJS
- **Database**: MySQL (using mysql2)
- **Authentication**: express-session (NO JWT, NO API)
- **Password Hashing**: bcrypt
- **Architecture**: MVC (Models, Views, Controllers)

## Project Structure

```
Bookly/
├── config/
│   └── database.js          # Database connection configuration
├── controllers/
│   ├── adminController.js   # Admin dashboard logic
│   ├── authController.js    # Authentication logic
│   ├── bookController.js    # Book management logic
│   ├── borrowController.js  # Borrowing logic
│   └── homeController.js    # Home page logic
├── middleware/
│   └── auth.js              # Authentication and authorization middleware
├── models/
│   ├── Book.js              # Book model
│   ├── Borrow.js            # Borrow model
│   └── User.js              # User model
├── routes/
│   └── index.js             # All application routes
├── views/
│   ├── partials/
│   │   ├── header.ejs       # Header partial
│   │   └── footer.ejs       # Footer partial
│   ├── 404.ejs              # 404 error page
│   ├── 500.ejs              # 500 error page
│   ├── admin-dashboard.ejs  # Admin dashboard page
│   ├── book-details.ejs     # Book details page
│   ├── books.ejs            # Books management page (Admin)
│   ├── borrow-book.ejs      # Borrow book page
│   ├── home.ejs             # Home page
│   ├── login.ejs            # Login page
│   ├── my-books.ejs         # My borrowed books page
│   └── register.ejs         # Registration page
├── app.js                   # Express app configuration
├── server.js                # Server entry point
├── database.sql             # Database setup script
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## Database Schema

### Tables

1. **users**
   - id (INT, PRIMARY KEY, AUTO_INCREMENT)
   - name (VARCHAR(100))
   - email (VARCHAR(100), UNIQUE)
   - password (VARCHAR(255)) - hashed with bcrypt
   - role (ENUM: 'admin', 'user')
   - created_at (TIMESTAMP)

2. **books**
   - id (INT, PRIMARY KEY, AUTO_INCREMENT)
   - title (VARCHAR(255))
   - author (VARCHAR(100))
   - category (VARCHAR(50))
   - available (BOOLEAN)
   - created_at (TIMESTAMP)

3. **borrows**
   - id (INT, PRIMARY KEY, AUTO_INCREMENT)
   - user_id (INT, FOREIGN KEY)
   - book_id (INT, FOREIGN KEY)
   - borrow_date (DATE)
   - return_date (DATE, NULL)
   - status (ENUM: 'borrowed', 'returned')
   - created_at (TIMESTAMP)

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MySQL Server (XAMPP, WAMP, or standalone MySQL)
- npm (comes with Node.js)

### Step 1: Clone or Download the Project

Navigate to the project directory:
```bash
cd Bookly
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Database Setup

1. Start your MySQL server (if using XAMPP, start Apache and MySQL)

2. Open MySQL (phpMyAdmin or MySQL command line) and run the SQL script:
   ```bash
   mysql -u root -p < database.sql
   ```
   
   Or manually:
   - Open phpMyAdmin (http://localhost/phpmyadmin)
   - Create a new database named `express`
   - Import the `database.sql` file or copy-paste its contents

### Step 4: Environment Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```
   (On Linux/Mac: `cp .env.example .env`)

2. Edit `.env` file with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=          # Leave empty if no password
   DB_NAME=express
   DB_PORT=3306
   SESSION_SECRET=your-secret-key-change-this-in-production
   PORT=3000
   ```

### Step 5: Run the Application

```bash
npm start
```

The server will start on `http://localhost:3000`

## Creating an Admin Account

After setting up the database, you need to create an admin user:

### Method 1: Using the Helper Script (Recommended)

1. **Register a user** through the web interface at `http://localhost:3000/register`
2. **Promote them to admin** using the helper script:
   ```bash
   npm run create-admin your-email@example.com
   ```
   
   Example:
   ```bash
   npm run create-admin admin@library.com
   ```

### Method 2: Using phpMyAdmin or MySQL

1. **Register a user** through the web interface
2. Open **phpMyAdmin** (http://localhost/phpmyadmin)
3. Select the `express` database
4. Go to the `users` table
5. Click **Edit** on the user you want to make admin
6. Change `role` from `user` to `admin`
7. Click **Go** to save

### Method 3: Using MySQL Command Line

1. **Register a user** through the web interface
2. Open MySQL command line or terminal
3. Run:
   ```sql
   USE express;
   UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
   ```

**Note**: You cannot run SQL commands in PowerShell. SQL commands must be executed in MySQL/phpMyAdmin.

## Pages

1. **Home Page** (`/`) - Displays all books in the library
2. **Register Page** (`/register`) - User registration
3. **Login Page** (`/login`) - User login
4. **Books Management** (`/admin/books`) - Admin only, full CRUD for books
5. **Book Details** (`/books/:id`) - View book details
6. **Borrow Book** (`/borrow/:id`) - Borrow a book (requires login)
7. **My Borrowed Books** (`/my-books`) - View and return borrowed books
8. **Admin Dashboard** (`/admin/dashboard`) - Admin statistics and overview

## Usage

### For Regular Users:
1. Register a new account
2. Login
3. Browse books on the home page
4. Click on a book to view details
5. Borrow available books
6. View and return borrowed books from "My Books"

### For Admins:
1. Login with admin account
2. Access admin dashboard for statistics
3. Manage books (add, edit, delete) from "Manage Books" page
4. View all library operations

## Security Features

- Password hashing with bcrypt (10 rounds)
- Session-based authentication
- Protected routes with middleware
- Role-based access control
- SQL injection prevention (using parameterized queries)

## Development

To run in development mode with auto-reload (requires nodemon):
```bash
npm run dev
```

## Notes

- This application uses **server-side rendering only** (no REST API)
- All routes use **GET and POST methods only**
- **No JWT tokens** - uses express-session for authentication
- **No ORM** - uses raw MySQL queries with mysql2
- Forms submit to POST routes and redirect back (traditional web app pattern)

## Troubleshooting

### Database Connection Error
- Ensure MySQL server is running
- Check database credentials in `.env`
- Verify database `express` exists

### Port Already in Use
- Change `PORT` in `.env` file
- Or stop the process using port 3000

### Session Not Working
- Check `SESSION_SECRET` in `.env`
- Ensure cookies are enabled in browser

## License

ISC
