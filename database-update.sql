-- Update users table to add status field for banning users
-- Run this SQL to update existing database

USE express;

-- Add status column if it doesn't exist
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS status ENUM('active', 'banned') DEFAULT 'active';

-- Update all existing users to active status
UPDATE users SET status = 'active' WHERE status IS NULL;
