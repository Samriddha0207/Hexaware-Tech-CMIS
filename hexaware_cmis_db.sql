-- Core Database for CMIS
CREATE DATABASE hexaware_cmis;
USE hexaware_cmis;

-- User Registration & Login Module [cite: 13]
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL, -- Requirement for unique registration [cite: 19]
    password VARCHAR(255) NOT NULL
);

-- Course Details Module [cite: 23]
CREATE TABLE courses (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(100),
    particulars TEXT
);

-- Student & Marks Module [cite: 5, 20]
CREATE TABLE students (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    internal_marks INT,
    end_exam_marks INT
);

-- Fee Details Module [cite: 24]
CREATE TABLE finance (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT,
    total_fee DECIMAL(10,2),
    fee_paid DECIMAL(10,2),
    balance_due DECIMAL(10,2) GENERATED ALWAYS AS (total_fee - fee_paid) STORED,
    FOREIGN KEY (student_id) REFERENCES students(student_id)
);