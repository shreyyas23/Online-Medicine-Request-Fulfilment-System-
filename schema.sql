-- Medicine Request Tracking System - Database Schema
-- This file is for reference only. The setup.js script will create these tables automatically.

-- Create Database
CREATE DATABASE IF NOT EXISTS medicine_tracker;
USE medicine_tracker;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    firstName VARCHAR(50) NOT NULL,
    lastName VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'pharmacist', 'patient') DEFAULT 'patient' NOT NULL,
    phoneNumber VARCHAR(20),
    address TEXT,
    isActive BOOLEAN DEFAULT TRUE,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Medicine Requests Table
CREATE TABLE IF NOT EXISTS medicine_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    requestNumber VARCHAR(20) NOT NULL UNIQUE,
    patientId INT NOT NULL,
    medicineName VARCHAR(200) NOT NULL,
    dosage VARCHAR(100) NOT NULL,
    quantity INT NOT NULL,
    prescriptionImage VARCHAR(500),
    doctorName VARCHAR(100),
    status ENUM(
        'pending',
        'reviewed',
        'approved',
        'processing',
        'ready_for_pickup',
        'completed',
        'cancelled',
        'rejected'
    ) DEFAULT 'pending' NOT NULL,
    priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
    notes TEXT,
    reviewedBy INT,
    reviewedAt DATETIME,
    completedAt DATETIME,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patientId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (reviewedBy) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_patient (patientId),
    INDEX idx_status (status),
    INDEX idx_request_number (requestNumber),
    INDEX idx_created (createdAt)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    orderNumber VARCHAR(20) NOT NULL UNIQUE,
    requestId INT NOT NULL,
    patientId INT NOT NULL,
    pharmacistId INT,
    totalAmount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    paymentStatus ENUM('pending', 'paid', 'refunded') DEFAULT 'pending',
    paymentMethod ENUM('cash', 'card', 'insurance', 'online'),
    deliveryMethod ENUM('pickup', 'home_delivery') DEFAULT 'pickup',
    deliveryAddress TEXT,
    status ENUM(
        'pending',
        'preparing',
        'ready',
        'out_for_delivery',
        'delivered',
        'cancelled'
    ) DEFAULT 'pending' NOT NULL,
    notes TEXT,
    fulfilledAt DATETIME,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (requestId) REFERENCES medicine_requests(id) ON DELETE CASCADE,
    FOREIGN KEY (patientId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (pharmacistId) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_request (requestId),
    INDEX idx_patient (patientId),
    INDEX idx_status (status),
    INDEX idx_order_number (orderNumber),
    INDEX idx_created (createdAt)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Sample Data (Optional)
-- Insert default admin user (password: admin123 - hashed)
INSERT INTO users (firstName, lastName, email, password, role, phoneNumber, address) 
VALUES (
    'Admin', 
    'User', 
    'admin@medtrack.com', 
    '$2a$10$YourHashedPasswordHere',
    'admin',
    '+1234567890',
    '123 Admin Street'
);

-- Notes:
-- 1. Sequelize will automatically create these tables when you run 'npm run setup'
-- 2. Passwords are hashed using bcryptjs
-- 3. Request numbers are auto-generated in format: MRQ-YYYYMMDD-XXXX
-- 4. Order numbers are auto-generated in format: ORD-YYYYMMDD-XXXX
-- 5. Timestamps (createdAt, updatedAt) are managed automatically by Sequelize
-- 6. Foreign key constraints ensure data integrity
