# Express-1

A TypeScript-based Express.js server with PostgreSQL database integration.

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
├── server.ts       # Main server file
└── config/
    └── index.ts    # Configuration management
```

## Technologies

- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **PostgreSQL** - Database
- **dotenv** - Environment variables management
- **tsx** - TypeScript executor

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
