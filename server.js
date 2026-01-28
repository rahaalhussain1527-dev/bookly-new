/**
 * Server Entry Point
 * Starts the Express server
 */

const app = require('./app');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
