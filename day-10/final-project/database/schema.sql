
CREATE DATABASE IF NOT EXISTS facility_management_db;

USE facility_management_db;

-- Facilities Table
CREATE TABLE IF NOT EXISTS facilities (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    location VARCHAR(150) NOT NULL,
    cleanliness DECIMAL(4,2) DEFAULT 0.00,
    status ENUM('Good', 'Average', 'Poor') DEFAULT 'Good',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
);

-- Inspections Table
CREATE TABLE IF NOT EXISTS inspections (
    id INT NOT NULL AUTO_INCREMENT,
    facility_id INT NOT NULL,
    inspector VARCHAR(100) NOT NULL,
    inspection_date DATE NOT NULL,
    cleanliness INT NOT NULL,
    odor INT NOT NULL,
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX (facility_id)
);

-- Complaints Table
CREATE TABLE IF NOT EXISTS complaints (
    id INT NOT NULL AUTO_INCREMENT,
    facility_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    priority ENUM('Low', 'Medium', 'High') DEFAULT 'Medium',
    status ENUM('Pending', 'In Progress', 'Resolved') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX (facility_id)
);
