# TaskFlow – Full Stack Task Management Application

TaskFlow is a full-stack task management application that allows users to create, view, update, complete and delete tasks.

## Technologies Used

**Frontend:** React, Vite, CSS, Axios

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

## Features

- Create new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Search tasks by title
- Filter tasks by status and priority
- Store task data permanently in MongoDB
- REST API integration

## Project Structure

- `frontend/` – React application
- `backend/` – Express server and MongoDB integration

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Samiksha2707/TaskFlow.git
cd TaskFlow
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

Start the backend:

```bash
node server.js
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the localhost URL displayed by Vite.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Fetch tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

## Author

Sameeksha Khalse

GitHub: https://github.com/Samiksha2707