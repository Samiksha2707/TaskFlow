# TaskFlow – Personal To-Do Application

A full-stack Personal To-Do Application that helps users organize, manage, and track their daily tasks. TaskFlow provides secure authentication, personal task management, and profile settings through a clean and interactive dashboard.

## 🚀 Features

### Authentication
- User Registration and Login
- JWT-based authentication
- Secure password hashing using bcrypt
- Logout functionality
- Multi-user support with private task data

### Task Management
- Create new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed or reopen them
- Set task descriptions and categories
- Assign priority levels (Low, Medium, High)
- Set task due dates
- Search tasks by title
- Filter tasks by status and priority

### Dashboard
- View total tasks
- Track pending tasks
- Track completed tasks
- Interactive task management interface

### Profile Management
- View account information
- Update name and email address
- Change account password

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt

## 📁 Project Structure

```text
TaskFlow/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── Auth.jsx
│   │   └── App.css
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Samiksha2707/TaskFlow.git
cd TaskFlow
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
JWT_SECRET=your_long_random_secret
```

Make sure MongoDB is installed and running.

Start the backend:

```bash
node server.js
```

The backend server will run on:

`http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔐 Security and Data Privacy

- User passwords are hashed before being stored.
- JWT authentication protects private routes.
- Each task is associated with its respective user.
- Backend APIs enforce ownership checks when retrieving, updating, and deleting tasks.
- Users can access only their own tasks.
- Environment variables are excluded from version control.

## 💡 Application Workflow

1. Register a new account or log in.
2. Access your personal dashboard.
3. Create and organize tasks.
4. Update task details and priorities.
5. Mark tasks as completed when finished.
6. Manage your account through Profile Settings.

## 👩‍💻 Developer

**Sameeksha Khalse**

MCA Student | Full Stack Developer

GitHub: https://github.com/Samiksha2707

LinkedIn: https://www.linkedin.com/in/sameeksha-khalse-32401227b

## 📌 Project Information

Developed as part of the **GETFLY Technologies Full Stack Development Internship Assignment**.

