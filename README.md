# To-Do List Management System (MERN)

A full-stack MERN app with clean, attractive UI (no Tailwind). Users can register/login, and then add, edit, delete, and mark tasks complete. Tasks are persisted per user in MongoDB. Auth uses HTTP-only cookies with JWT.

## Features
- **Auth**: Register, Login, Logout, `GET /api/auth/me` for current user.
- **Tasks**: Create, List, Update, Delete. Filter by All/Active/Completed on UI.
- **Security**: JWT stored in HTTP-only cookie. CORS configured for dev.
- **UI**: Modern, minimal, responsive. No Tailwind.

## Tech Stack
- **Frontend**: React + Vite + React Router
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **Auth**: JWT (cookies)

## Project Structure
```
backend/
  src/
    app.js
    index.js
    config/db.js
    controllers/
    middleware/
    models/
    routes/
  .env.example
  package.json
  .gitignore
frontend/
  src/
    components/
    pages/
    state/
    utils/
    main.jsx
    App.jsx
  .env.example
  index.html
  package.json
  vite.config.js
```

## Prerequisites
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

## Setup
### 1) Backend
1. Copy `backend/.env.example` to `backend/.env` and adjust values:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_app
JWT_SECRET=supersecretjwt
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```
2. Install dependencies and start dev server:
```
cd backend
npm install
npm run dev
```
The server runs at `http://localhost:5000`. Health check: `GET /api/health`.

### 2) Frontend
1. Copy `frontend/.env.example` to `frontend/.env` and adjust if needed:
```
VITE_API_URL=http://localhost:5000/api
```
2. Install and run:
```
cd frontend
npm install
npm run dev
```
Open the app at the URL shown (default `http://localhost:5173`).

## API Overview
- `POST /api/auth/register` { name, email, password }
- `POST /api/auth/login` { email, password }
- `GET /api/auth/me` (cookie required)
- `POST /api/auth/logout`
- `GET /api/tasks` (cookie required)
- `POST /api/tasks` { title, description?, dueDate? }
- `PUT /api/tasks/:id` { title?, description?, dueDate?, completed? }
- `DELETE /api/tasks/:id`

## Notes
- Cookies require `credentials: 'include'` on fetch (handled in `frontend/src/utils/api.js`).
- In production, set secure cookies and correct CORS/CLIENT_URL.
- Update `JWT_SECRET` to a strong secret in production.

## Scripts
- Backend: `npm run dev` (nodemon), `npm start`
- Frontend: `npm run dev`, `npm run build`, `npm run preview`

## License
MIT
