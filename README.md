# MERN Auth Todo App

Full-stack Todo application with user authentication. React and Express run together as a **single Node.js application** — Express serves the built React frontend and API routes on one port.

## Architecture

```
Browser
   |
   v
Express Server (single port)
   |
   +--> React Frontend (static files from client/dist)
   +--> Authentication APIs (/api/auth/*)
   +--> Todo APIs (/api/todos/*)
   |
   v
MongoDB
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas connection string

## Installation

### 1. Navigate to the project

```bash
cd mern-auth-todo-app
```

### 2. Install all dependencies

```bash
npm run install-all
```

### 3. Configure server environment

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-auth-todo
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
```

No client `.env` file is required — the frontend uses relative API paths (`/api/...`).

## Running the Application

### Production mode (build + start)

```bash
npm start
```

This builds the React app and starts Express on one port.

### Development mode (auto-rebuild frontend + nodemon)

```bash
npm run dev
```

Open: **http://localhost:5000**

## Scripts

| Script | Description |
|--------|-------------|
| `npm run install-all` | Install root, server, and client dependencies |
| `npm run build` | Build React app to `client/dist` |
| `npm start` | Build client, then start Express server |
| `npm run dev` | Watch-build client + nodemon server |
| `npm run server` | Start server only (requires prior build) |

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login user |
| POST | `/api/auth/logout` | Yes | Logout user |
| GET | `/api/users/profile` | Yes | Get user profile |
| GET | `/api/todos` | Yes | Get all todos |
| POST | `/api/todos` | Yes | Create todo |
| PUT | `/api/todos/:id` | Yes | Update todo |
| DELETE | `/api/todos/:id` | Yes | Delete todo |

## Tech Stack

- **MongoDB** — Database
- **Express.js** — Backend + static file server
- **React.js** — Frontend (built to static files)
- **Node.js** — Single runtime
- **JWT** — Authentication
- **bcryptjs** — Password hashing
- **Axios** — HTTP client (relative `/api` paths)
- **React Router DOM** — Client-side routing with Express fallback
