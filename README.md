# Role-Based Access Control (RBAC) API

A Node.js API for managing user authentication and role-based access control (RBAC) using JWT tokens and MongoDB.

## ✨ Features

- 🔐 **User Authentication**: Secure user registration and login with JWT
- 👥 **Role-Based Access Control**: Fine-grained permission management
- 🔒 **Protected Routes**: Middleware for route protection based on user roles
- 📝 **Request Validation**: Robust input validation using Zod
- 📊 **Logging**: Comprehensive logging with Winston
- 🚀 **RESTful API**: Clean and intuitive API endpoints
- 🛡️ **Security**: Password hashing with bcryptjs
- 🗃️ **MongoDB**: Scalable NoSQL database with Mongoose ODM

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Zod
- **Logging**: Winston
- **Development**: Nodemon for hot-reloading

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## 🚀 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/AnshKumar10/NodeJs-RBAC-Tutorial.git
   cd NodeJs-RBAC-Tutorial
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add the following variables:
   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=30d
   NODE_ENV=development
   ```

## 🏃‍♂️ Running the Application

### Development Mode
```bash
npm run dev
```

The server will start on `http://localhost:3000` by default.

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user and get JWT token

### User Management
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Role Management
- `POST /api/roles` - Create a new role (Admin only)
- `GET /api/roles` - Get all roles
- `PUT /api/roles/:id` - Update role
- `DELETE /api/roles/:id` - Delete role

## 🔒 Role-Based Access Control

- **Admin**: Full access to all resources
- **User**: Limited access to their own resources
- **Manager**: Access to manage users (read/update)


---

<div align="center">
  Made with ❤️ by Ansh Kumar
</div>
