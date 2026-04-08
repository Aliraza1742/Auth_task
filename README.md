# Auth Task (MERN Authentication App)

This project is a full-stack authentication app with:
- Email/password signup and login
- Google sign-in/signup from the frontend
- JWT-based auth response from the backend
- MongoDB for user storage

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios, Google OAuth
- Backend: Node.js, Express, Mongoose, JWT, bcryptjs
- Database: MongoDB Atlas (or local MongoDB)

## Project Structure

```text
Auth_task/
├── backend/
│   ├── .env
│   ├── package.json
│   ├── server.js
│   ├── controllers/
│   │   ├── googleAuth.js
│   │   ├── login.js
│   │   └── signup.js
│   ├── models/
│   │   └── User.js
│   └── routes/
│       └── auth.js
├── frontend/
│   ├── .env
│   ├── package.json
│   ├── index.html
│   ├── postcss.config.cjs
│   ├── tailwind.config.cjs
│   ├── vite.config.js
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── main.jsx
│   │   ├── api/
│   │   │   └── auth.js
│   │   └── pages/
│   │       ├── dashboard.jsx
│   │       ├── login.jsx
│   │       └── signup.jsx
│   └── README.md
└── README.md
```

## Setup Instructions

### 1. Prerequisites

Install these first:
- Node.js 18+ (Node.js 20+ recommended)
- MongoDB Atlas account (or local MongoDB instance)
- Google Cloud OAuth credentials (for Google login)

### 2. Clone and install dependencies

Install dependencies in each app folder:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Environment Variables

Create `.env` files in both `backend` and `frontend`.

### Backend `.env` (required)

```env
MONGO_URI=
JWT_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
PORT=5000
FRONTEND_URL=http://localhost:5173
```

Notes:
- `MONGO_URI`: MongoDB connection string.
- `JWT_SECRET`: Long random secret used to sign JWT tokens.
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`: Google OAuth credentials.
- `PORT`: Optional, defaults to `5000` in code.
- `FRONTEND_URL`: Optional, used by redirect flow in backend (`googleAuthCallback`).

### Frontend `.env` (required)

```env
VITE_GOOGLE_CLIENT_ID=
```

Notes:
- `VITE_GOOGLE_CLIENT_ID` must match the OAuth web client configured in Google Cloud.

## How to Run Locally

Run backend and frontend in separate terminals.

### Terminal 1: Start backend

```bash
cd backend
npm run dev
```

Backend runs on:
- `http://localhost:5000`

### Terminal 2: Start frontend

```bash
cd frontend
npm run dev
```

Frontend runs on:
- `http://localhost:5173`

## API Endpoints (Auth)

Base URL:
- `http://localhost:5000/api/auth`

Routes:
- `POST /signup`
- `POST /login`
- `POST /google-auth`

## Screenshots

### Signup
![Signup](screenshots/signup.png)

### Login
![Login](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

## Important Security Note

The current `.env` files in this workspace contain real-looking credentials/secrets.
For safety:
- rotate/revoke exposed credentials immediately
- do not commit real secrets to Git
- use `.env.example` files for shared config templates

## Scripts Reference

### Backend

- `npm run dev`: run server with watch mode
- `npm start`: run server normally

### Frontend

- `npm run dev`: start Vite dev server
- `npm run build`: create production build
- `npm run preview`: preview production build
- `npm run lint`: run ESLint
