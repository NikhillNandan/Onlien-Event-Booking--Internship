# Online Event Booking and Management System

## Project Overview
The **Online Event Booking and Management System** is a high-performance, dynamic web application designed to streamline the process of discovering and registering for professional and cultural events. Built during an internship at **MYZAS Technologies Pvt Ltd**, this platform provides a seamless experience for both participants and administrators.

### 🌟 Key Features
- **User Portal**: Browse, search, and book tickets for Workshops, Webinars, and Cultural Activities.
- **Admin Dashboard**: Comprehensive monitoring of user registrations, event-related data, and real-time platform analytics.
- **Asset Management**: Admins can Create (Launch), Update, and Delete event assets securely.
- **Secure Authentication**: JWT-based login and registration with robust form validation (RegEx-based).
- **Responsive Layout**: Premium, mobile-responsive glassmorphism UI designed for modern browsers.

## 🛠️ Technology Stack
- **Frontend**: React (Vite), Tailwind CSS, Lucide Icons, Framer Motion (animations)
- **Backend (API)**: PHP 8.x
- **Database**: MySQL (PDO for security and normalization)
- **Security**: XSS Protection, SQL Injection Prevention (Prepared Statements), JWT Simulation

## 📂 Project Structure
```text
├── backend/
│   ├── index.php       # Unified REST API Router (PHP)
│   └── database.sql    # Schema and Normalization setup
└── frontend/
    ├── src/
    │   ├── components/ # Reusable UI components (Modals, Cards)
    │   ├── context/    # Global State (Auth)
    │   └── pages/      # Application views (Home, Admin, MyBookings)
```

## 🚀 Getting Started

### Prerequisites
- PHP 8.0+ installed
- MySQL Server (e.g., XAMPP, WAMP, or standalone)

### 1. Database Setup
Create a database named `event_booking_db` and import the schema. You can use the provided `seed.php` tool to populate it with **Workshops, Webinars, and Cultural Activities**.

### 2. Launch Backend
Start the PHP server:
```bash
cd backend
php -S localhost:5000 index.php
```

### 3. Launch Frontend
```bash
cd frontend
npm install
npm run dev
```

## 🎓 Internship Contributions
This project was developed as part of the Web Development Internship at **MYZAS Technologies Pvt Ltd**.
- **Role**: Web Development Intern
- **Responsibilities**: 
    - Full-stack integration of frontend modules with Node.js/MySQL.
    - Implementing responsive UI layouts using Tailwind CSS.
    - Enhancing form validation and database normalization.
    - Participating in Scrum meetings and project walkthroughs.

---
© 2026 Online Event Booking System | MYZAS Technologies Internship Project
