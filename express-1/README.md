# Express-1

A TypeScript-based Express.js server with PostgreSQL database integration, featuring user authentication, role-based access control, and user profile management.

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the root directory with your database connection string:

```
DATABASE_URL=postgresql://username:password@localhost:5432/dbname
```

## Running the Server

Development mode (with hot reload):

```bash
npm run dev
```

The server runs on **port 5000** by default.

## Project Structure

```
src/
├── app.ts                      # Express app configuration
├── server.ts                   # Main server file
├── config/
│   └── index.ts               # Configuration management
├── db/
│   └── index.db.ts            # Database connection setup
├── middleware/
│   ├── auth.ts                # JWT authentication & role-based access control
│   ├── logger.ts              # Request logging middleware
│   └── index.d.ts             # Type definitions
└── modules/
    ├── auth/                  # Authentication module
    │   ├── auth.controller.ts
    │   ├── auth.route.ts
    │   └── auth.service.ts
    ├── user/                  # User management module
    │   ├── user.controller.ts
    │   ├── user.interface.ts
    │   ├── user.route.ts
    │   └── user.service.ts
    └── profile/               # User profile module
        ├── profile.controller.ts
        ├── profile.route.ts
        └── profile.service.ts
```

## Implemented Features

### Authentication Module (`/api/auth`)

- **POST `/api/auth/login`** - User login with credentials
- **POST `/api/auth/refresh-token`** - Refresh JWT token for extended sessions
- JWT-based authentication with secure token management

### User Module (`/api/user`)

- **POST `/api/user`** - Create new user
- **GET `/api/user`** - Get all users (protected - requires authentication)
- **GET `/api/user/:id`** - Get specific user by ID
- **PUT `/api/user/:id`** - Update user information
- **DELETE `/api/user/:id`** - Delete user
- Role-based access control (admin, agent, user roles)

### Profile Module (`/api/profile`)

- **POST `/api/profile`** - Create user profile

## Technologies & Dependencies

### Core Framework

- **Express.js 5.2.1** - Web framework
- **TypeScript 6.0.3** - Type-safe JavaScript
- **tsx 4.22.1** - TypeScript executor for Node.js

### Database

- **PostgreSQL** - Relational database
- **pg 8.20.0** - PostgreSQL client for Node.js

### Authentication & Security

- **@nestjs/jwt 11.0.2** - JWT token management
- **bcrypt 6.0.0** - Password hashing and encryption
- **jsonwebtoken 9.0.10** - JWT token creation and verification

### Middleware & Utilities

- **cookie-parser 1.4.7** - Parse HTTP cookies
- **dotenv 17.4.2** - Environment variables management

### Development Tools

- **@types/express** - TypeScript types for Express
- **@types/node** - TypeScript types for Node.js
- **@types/pg** - TypeScript types for PostgreSQL
- **@types/bcrypt** - TypeScript types for bcrypt
- **@types/jsonwebtoken** - TypeScript types for JWT
- **@types/cookie-parser** - TypeScript types for cookie-parser

## Key Implemented Features

✅ User authentication with JWT tokens  
✅ Password encryption with bcrypt  
✅ Role-based access control (RBAC)  
✅ User CRUD operations  
✅ User profile management  
✅ Token refresh mechanism  
✅ Request logging middleware  
✅ Cookie-based session support  
✅ TypeScript for type safety  
✅ PostgreSQL database integration

## API Endpoints

### Users CRUD Operations

- **POST** `/api/user` - Create a new user
- **GET** `/api/user` - Get all users
- **GET** `/api/user/:id` - Get a specific user by ID
- **PUT** `/api/user/:id` - Update a user
- **DELETE** `/api/user/:id` - Delete a user

## Database

Automatically creates a `users` table with the following schema:

- id (SERIAL PRIMARY KEY)
- name (VARCHAR)
- email (VARCHAR, UNIQUE)
- password (VARCHAR)
- is_active (BOOLEAN, default: true)
- age (INT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
