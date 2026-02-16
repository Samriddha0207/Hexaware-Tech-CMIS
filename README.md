CMIS - College Management Information System
📌 Project Overview
The College Management Information System (CMIS) is a secure, modular web application designed for Hexaware. It streamlines academic and financial management by providing distinct modules for student performance tracking, course management, and fee transparency.

🚀 Features & Modules
User Registration & Login: Secure authentication using JWT (JSON Web Tokens). Includes validation to prevent duplicate registrations.

Student Marks Module: Searchable interface to view internal and end-exam marks via Student ID.

Course Details: Dynamic listing of available courses and their specific particulars.

Fee Details: Real-time calculation of total fees, amount paid, and balance due.

🛠️ Tech Stack
Frontend: HTML5, CSS3 (Vertical Sidebar Layout), Vanilla JavaScript (ES6+).

Backend: Java Spring Boot (RESTful APIs).

Database: MySQL with Hibernate ORM for data mapping.

Security: JWT-based stateless authentication.

Data Format: All communication is handled via JSON.


PROJECT STRUCTURE
CMIS_Project/
├── frontend/
│   ├── index.html      # Main UI structure
│   ├── style.css       # Custom styling & Vertical Tabs
│   └── script.js       # JSON-based API logic & Routing
├── backend/
│   ├── src/main/java/com/hexaware/cmis/
│   │   ├── controller/ # Auth & Module REST Controllers
│   │   ├── model/      # Database Entities (ORM)
│   │   ├── repository/ # Data Access Layer
│   │   └── security/   # JWT Logic
│   └── src/main/resources/
│       ├── application.properties # Configurable DB URLs
│       └── schema.sql             # Database table definitions
└── README.md
