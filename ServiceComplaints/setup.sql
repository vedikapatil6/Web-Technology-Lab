CREATE DATABASE IF NOT EXISTS service_complaints_db;
USE service_complaints_db;

CREATE TABLE IF NOT EXISTS complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    organization VARCHAR(100) NOT NULL,
    user_name VARCHAR(100) NOT NULL,
    complaint_details TEXT NOT NULL,
    submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
