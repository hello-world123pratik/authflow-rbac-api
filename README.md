## AuthFlow RBAC API

AuthFlow RBAC API is a backend-focused MERN stack project that implements JWT-based authentication, Role-Based Access Control (RBAC), and secure CRUD APIs, along with a minimal React frontend to demonstrate and test the APIs.

This project is designed to showcase clean backend architecture, security best practices, and scalability readiness.

## Tech Stack

## Backend

Node.js

Express.js

MongoDB + Mongoose

JWT Authentication

bcrypt Password Hashing

Zod Input Validation

Swagger (OpenAPI)


## Frontend

React (Vite)

Axios

React Router


## Features

## Backend

User Registration & Login

JWT Authentication

Role-Based Access Control (user, admin)

Admin-only user management

CRUD APIs for Tasks

Centralized Error Handling

API Validation

Scalable project structure

Admin Seeder Script


## Frontend


User Registration & Login

JWT-protected routes

Admin dashboard for user management

Task CRUD UI

Success and error messages from APIs


## Project Structure

authflow-rbac-api/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/
│   ├── validations/
│   ├── utils/
│   ├── config/
│   └── seedAdmin.js
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── auth/
│   │   └── api/
└── README.md


## Setup Instructions

## Prerequisites

Node.js (v18+)

MongoDB (Local or Atlas)

npm or yarn

## Backend Setup

cd backend
npm install

Create .env file in backend/
PORT=5000
MONGO_URI=mongodb://localhost:27017/rbac_auth
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
NODE_ENV=development
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin@123

Seed Default Admin
node seedAdmin.js

Start Backend
npm run dev


Backend runs at:

http://localhost:5000/api/v1


## Frontend Setup

cd frontend
npm install

Create .env file in frontend/
VITE_API_BASE_URL=http://localhost:5000/api/v1

Start Frontend
npm run dev


Frontend runs at:

http://localhost:5173


## Security & Scalability

Password hashing using bcrypt

Secure JWT handling

Role-based authorization

Input validation with Zod

Modular architecture for scaling

Ready for Docker, Redis, logging, or microservices


## API Documentation

## API Documentation

The backend API includes **Swagger (OpenAPI) documentation**. You can access it at:

[Swagger UI](http://localhost:5000/api-docs)

> Note: The URL above works when the backend server is running locally.  
> For protected routes, make sure to use the **Authorize** button in Swagger to provide a JWT token.

Well-structured REST APIs with proper status codes


## Author

Pratik Shirsath
