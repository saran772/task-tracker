# Task Tracker — MERN Stack Application

A full-stack Task Tracker web application built with MongoDB, Express.js, React.js, and Node.js. Create, view, update, and delete tasks with filtering, sorting, and real-time UI updates — no page refresh needed.

## Live Demo

- **Frontend:** _add your deployed frontend URL here_
- **Backend API:** _add your deployed backend URL here_

## Features

- Create, Read, Update, Delete (CRUD) tasks
- Form validation (title required, length limits)
- Filter tasks by status and priority
- Sort tasks by date, priority, or title
- Task counts dashboard (total, pending, in-progress, completed)
- Responsive UI — works on mobile and desktop
- Dynamic updates without page refresh
- Toast notifications for user feedback
- RESTful API with Express + MongoDB

## Tech Stack

- **Frontend:** React.js (Vite), Axios, plain CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)

## Project Structure

```
task-tracker/
├── server/                  # Express + MongoDB backend
│   ├── models/Task.js       # Mongoose schema
│   ├── routes/taskRoutes.js # CRUD REST routes
│   ├── server.js            # Entry point
│   └── .env.example
├── client/                  # React frontend
│   ├── src/
│   │   ├── api/taskApi.js   # Axios API calls
│   │   ├── components/      # TaskForm, TaskList, TaskItem, FilterBar, Toast
│   │   ├── App.jsx
│   │   └── index.css
│   └── .env.example
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/task-tracker.git
cd task-tracker
```

### 2. Backend Setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` and add your MongoDB connection string:

```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Run the server:

```bash
npm run dev
```

Server runs on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd client
npm install
cp .env.example .env
```

Run the frontend:

```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

## API Endpoints

| Method | Endpoint          | Description          |
|--------|--------------------|-----------------------|
| GET    | /api/tasks         | Get all tasks (supports `?status=`, `?priority=`, `?sortBy=`, `?order=`) |
| GET    | /api/tasks/:id     | Get single task       |
| POST   | /api/tasks         | Create new task       |
| PUT    | /api/tasks/:id     | Update task           |
| DELETE | /api/tasks/:id     | Delete task           |

## Deployment

- **Backend:** Deployed on Render (Node.js Web Service)
- **Frontend:** Deployed on Vercel
- **Database:** MongoDB Atlas (cloud)

## License

MIT
