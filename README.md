# సూర్య న్యూస్ - Telugu Newspaper Website

A full-stack Telugu newspaper website built with React + Vite (frontend) and Node.js + Express + MongoDB (backend).

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Axios
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Auth:** JWT-based authentication
- **Styling:** Custom CSS with Noto Sans Telugu font

## Prerequisites

- Node.js 18+
- MongoDB running locally on port 27017

## Setup

```bash
# Install all dependencies
npm install
cd client && npm install
cd ../server && npm install
cd ..

# Seed the database with sample data
npm run seed

# Run both frontend and backend
npm run dev
```

## URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5001/api
- **Admin Panel:** http://localhost:3000/admin/login

## Admin Credentials

- **Username:** admin
- **Password:** admin123

## Project Structure

```
newspaper/
├── client/          # React + Vite frontend
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── pages/        # Page components (Home, Category, Article, Admin)
│       ├── services/     # API service layer
│       └── context/      # Auth context
├── server/          # Express backend
│   ├── models/      # Mongoose schemas
│   ├── routes/      # API routes
│   ├── middleware/   # Auth & upload middleware
│   └── uploads/     # Image uploads
└── package.json     # Root scripts
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Admin login |
| GET | /api/articles | List articles (supports filters) |
| GET | /api/articles/:slug | Get single article |
| POST | /api/articles | Create article (admin) |
| PUT | /api/articles/:id | Update article (admin) |
| DELETE | /api/articles/:id | Delete article (admin) |
| GET | /api/categories | List categories |
| POST | /api/categories | Create category (admin) |
| PUT | /api/categories/:id | Update category (admin) |
| DELETE | /api/categories/:id | Delete category (admin) |
