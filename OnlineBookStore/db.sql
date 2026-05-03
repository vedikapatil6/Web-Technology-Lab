CREATE DATABASE IF NOT EXISTS bookstore_db;
USE bookstore_db;

CREATE TABLE IF NOT EXISTS book (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL
);

CREATE TABLE IF NOT EXISTS user (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL
);

INSERT INTO book (title, author, description, price) VALUES 
('The Great Gatsby', 'F. Scott Fitzgerald', 'A novel set in the Jazz Age that tells the tragic story of Jay Gatsby.', 10.99),
('1984', 'George Orwell', 'A dystopian social science fiction novel and cautionary tale.', 14.50),
('To Kill a Mockingbird', 'Harper Lee', 'A novel about the serious issues of rape and racial inequality.', 12.99),
('Pride and Prejudice', 'Jane Austen', 'A romantic novel of manners.', 9.99);
