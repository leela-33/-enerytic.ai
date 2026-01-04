# Enerytic AI – Full Stack Course Management App

A full-stack web application built with **React, Node.js, Express, and SQLite** that supports user authentication and course management (CRUD operations). This project demonstrates secure API handling, JWT authentication, and a clean React UI.

---

## 🚀 Features

- 🔐 User Authentication (Register & Login using JWT)
- 📚 Course Management
  - Add Course
  - View Courses
  - Delete Course
- 🗄 SQLite Database Integration
- 🧩 RESTful APIs with Express
- 🎨 Clean and responsive UI using CSS
- 🔒 Protected routes using JWT middleware

---

## 🛠 Tech Stack

### Frontend
- React
- JavaScript
- CSS
- Fetch API

### Backend
- Node.js
- Express.js
- SQLite3
- JSON Web Token (JWT)

---

## 📁 Project Structure

enerytic-ai/
│
├── backend/
│ ├── middleware/
│ │ └── authMiddleware.js
│ ├── models/
│ │ └── course.js
│ ├── routes/
│ │ ├── auth.js
│ │ └── courses.js
│ ├── database.js
│ ├── database.db
│ └── server.js
│
├── frontend/
│ ├── src/
│ │ ├── api.js
│ │ ├── Login.js
│ │ ├── Courses.js
│ │ ├── Login.css
│ │ ├── Courses.css
│ │ └── App.js
│ └── package.json
│
└── README.md

---

## 🔑 API Endpoints

### Authentication
- `POST /api/register` – Register new user
- `POST /api/login` – Login user and receive JWT

### Courses (Protected)
- `GET /api/courses` – Get all courses
- `POST /api/courses` – Add a new course
- `DELETE /api/course/:id` – Delete a course

> All course routes require **Authorization: Bearer <token>**

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone https://github.com/leela-33/enerytic-ai.git
cd enerytic-ai
2️⃣ Backend Setup
cd backend
npm install
npm start


Server runs on: http://localhost:5000

3️⃣ Frontend Setup
cd frontend
npm install
npm start


App runs on: http://localhost:3000

🧪 Test Credentials (Example)
Email: leelagunj7@gmail.com
Password: password1234
📌 Key Learning Outcomes

JWT-based authentication

Secure API development

Full CRUD operations

React hooks (useState, useEffect)

Backend–Frontend integration

Git & GitHub workflow

👨‍💻 Author

Leela
Aspiring Full Stack Developer
Skilled in React, Node.js, SQL, and REST APIs
