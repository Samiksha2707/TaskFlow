import Auth from "./Auth";
import { useEffect , useState } from "react";
import {
  LayoutDashboard,
  CheckSquare,
  Clock,
  Plus,
  Search,
  Bell,
  CalendarDays,
  MoreHorizontal,
  Trash2,
  Check,
  X,
  ListTodo,
  Target,
} from "lucide-react";
import "./App.css";
import API from "./services/api";

function App() {
  const [tasks, setTasks] = useState([]);

const [search, setSearch] = useState("");
const [showModal, setShowModal] = useState(false);
const [editingTaskId, setEditingTaskId] = useState(null);
const [user, setUser] = useState(() => {
  const savedUser = localStorage.getItem("user");
  return savedUser ? JSON.parse(savedUser) : null;
});
// Profile settings
const [showProfile, setShowProfile] = useState(false);

const [profileForm, setProfileForm] = useState({
  name: user?.name || "",
  email: user?.email || "",
});

const [passwordForm, setPasswordForm] = useState({
  currentPassword: "",
  newPassword: "",
});

const [profileMessage, setProfileMessage] = useState("");
const [newTask, setNewTask] = useState({
  title: "",
  description: "",
  category: "Development",
  priority: "Medium",
  dueDate: "",
});

useEffect(() => {
  const fetchTasks = async () => {
    if (!user) {
      setTasks([]);
      return;
    }

    try {
      const response = await API.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        setTasks([]);
      }
    }
  };

  fetchTasks();
}, [user]);


  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.length - completedTasks;

  const [activeFilter, setActiveFilter] = useState("All");

const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesFilter =
    activeFilter === "All" ||
    (activeFilter === "Pending" && !task.completed) ||
    (activeFilter === "Completed" && task.completed) ||
    (activeFilter === "High Priority" && task.priority === "High");

  return matchesSearch && matchesFilter;
});
 
async function toggleTask(id) {
  try {
    const task = tasks.find((item) => item._id === id);

    if (!task) return;

    const response = await API.put(`/tasks/${id}`, {
      completed: !task.completed,
    });

    setTasks((previousTasks) =>
      previousTasks.map((item) =>
        item._id === id ? response.data : item
      )
    );
  } catch (error) {
    console.error("Error updating task:", error);
    alert("Unable to update task status.");
  }
}


  
async function deleteTask(id) {
  try {
    await API.delete(`/tasks/${id}`);

    setTasks((previousTasks) =>
      previousTasks.filter((task) => task._id !== id)
    );
  } catch (error) {
    console.error("Error deleting task:", error);
    alert("Unable to delete task.");
  }
}

function editTask(task) {
  setNewTask({
    title: task.title,
    description: task.description,
    category: task.category,
    priority: task.priority,
    dueDate: task.dueDate || "",
  });

setEditingTaskId(task._id);  setShowModal(true);
}
 function handleInputChange(event) {
  const { name, value } = event.target;

  setNewTask((previousTask) => ({
    ...previousTask,
    [name]: value,
  }));
}


async function addTask(event) {
  event.preventDefault();

  if (!newTask.title.trim()) return;

  try {
    if (editingTaskId !== null) {
      // Update existing task in MongoDB
      const response = await API.put(
        `/tasks/${editingTaskId}`,
        newTask
      );

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === editingTaskId
            ? response.data
            : task
        )
      );
    } else {
      // Create new task in MongoDB
      const response = await API.post("/tasks", {
        ...newTask,
        completed: false,
      });

      setTasks((previousTasks) => [
        response.data,
        ...previousTasks,
      ]);
    }

    setNewTask({
      title: "",
      description: "",
      category: "Development",
      priority: "Medium",
      dueDate: "",
    });

    setEditingTaskId(null);
    setShowModal(false);

  } catch (error) {
    console.error("Error saving task:", error);
    alert("Unable to save task. Please check your backend server.");
  }
}
async function updateProfile(event) {
  event.preventDefault();

  try {
    const response = await API.put("/auth/profile", profileForm);

    setUser(response.data.user);
    localStorage.setItem("user", JSON.stringify(response.data.user));

    setProfileMessage("Profile updated successfully!");
  } catch (error) {
    setProfileMessage(
      error.response?.data?.message || "Profile update failed."
    );
  }
}
async function changePassword(event) {
  event.preventDefault();

  try {
    const response = await API.put(
      "/auth/change-password",
      passwordForm
    );

    setProfileMessage(response.data.message);

    setPasswordForm({
      currentPassword: "",
      newPassword: "",
    });
  } catch (error) {
    setProfileMessage(
      error.response?.data?.message || "Password change failed."
    );
  }
}
function handleLogout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  setUser(null);
  setTasks([]);
}
if (!user) {
  return <Auth onLogin={setUser} />;
}
return (
    <div className="app-container">
     
{/* Sidebar */}
<aside className="sidebar">
  <div className="logo">
    <div className="logo-icon">
      <CheckSquare size={24} />
    </div>
    <h2>TaskFlow</h2>
  </div>

  <p className="menu-label">MENU</p>

  <nav className="sidebar-menu">
    <a className="menu-item active" href="#dashboard">
      <LayoutDashboard size={19} />
      <span>Dashboard</span>
    </a>

    <a className="menu-item" href="#tasks">
      <ListTodo size={19} />
      <span>My Tasks</span>
    </a>

    <a className="menu-item" href="#completed">
      <CheckSquare size={19} />
      <span>Completed</span>
    </a>

    <a className="menu-item" href="#upcoming">
      <CalendarDays size={19} />
      <span>Upcoming</span>
    </a>
  </nav>

  <div className="sidebar-bottom">
    <div className="sidebar-tip">
      <Target size={25} />
      <h3>Stay focused!</h3>
      <p>Small progress every day leads to big results.</p>
    </div>

    <div className="profile">
      <div className="profile-avatar">
        {user.name?.charAt(0).toUpperCase() || "U"}
      </div>
      <div>
        <h4>{user.name}</h4>
        <p>{user.email}</p>
      </div>
    </div>
  </div>
</aside>


      {/* Main Content */}
      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Dashboard</p>
          </div>

         <div className="topbar-right">
          <button
  className="icon-button"
  onClick={() => {
    setProfileForm({
      name: user.name || "",
      email: user.email || "",
    });
    setProfileMessage("");
    setShowProfile(true);
  }}
>
  Profile Settings
</button>
  <button
    className="icon-button"
    onClick={handleLogout}
    title="Logout"
  >
    Logout
  </button>

  <div className="top-avatar">
    {user.name?.charAt(0).toUpperCase() || "U"}
  </div>
</div>
        </header>

        <section className="welcome-section">
          <div>
            <p className="welcome-small">YOUR PERSONAL WORKSPACE</p>
            <h1>Welcome back! 👋</h1>
            <p className="welcome-description">
              Organize your work, manage your tasks and stay productive.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={() => setShowModal(true)}
          >
            <Plus size={19} />
            Add New Task
          </button>
        </section>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">
              <ListTodo size={23} />
            </div>
            <div>
              <p>Total Tasks</p>
              <h2>{tasks.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Clock size={23} />
            </div>
            <div>
              <p>Pending Tasks</p>
              <h2>{pendingTasks}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <Check size={23} />
            </div>
            <div>
              <p>Completed Tasks</p>
              <h2>{completedTasks}</h2>
            </div>
          </div>
        </section>

        {/* Task Section */}
        <section className="tasks-section" id="tasks">
          <div className="section-heading">
            <div>
              <h2>My Tasks</h2>
              <p>Manage and track your daily activities.</p>
            </div>
          </div>

          <div className="filter-buttons">
  {["All", "Pending", "Completed", "High Priority"].map((filter) => (
    <button
      key={filter}
      className={`filter-button ${
        activeFilter === filter ? "selected" : ""
      }`}
      onClick={() => setActiveFilter(filter)}
    >
      {filter}
    </button>
  ))}
</div>

          <div className="task-toolbar">
            <div className="search-box">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search your tasks..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <span className="task-count">
              {tasks.length} tasks
            </span>
          </div>

          <div className="task-list">
            {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <ListTodo size={38} />
                <h3>No tasks found</h3>
                <p>Try another search or create a new task.</p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div
                  className={`task-card ${
                    task.completed ? "completed-task" : ""
                  }`}
                key={task._id}
                >
                  <button
                    className={`task-check ${
                      task.completed ? "checked" : ""
                    }`}
                    onClick={() => toggleTask(task._id)}
                    aria-label="Toggle task completion"
                  >
                    {task.completed && <Check size={15} />}
                  </button>

                  <div className="task-details">
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>

                    <div className="task-meta">
                      <span className="category-tag">
                        {task.category}
                      </span>

                      {task.dueDate && (
                        <span className="due-date">
                          <CalendarDays size={14} />
                          {task.dueDate}
                        </span>
                      )}
                    </div>
                  </div>

                 
<div className="task-actions">
  <span
    className={`priority-badge ${task.priority.toLowerCase()}`}
  >
    {task.priority}
  </span>

  <button
    className="edit-button"
    onClick={() => editTask(task)}
    aria-label="Edit task"
  >
    Edit
  </button>

  <button
    className="delete-button"
    onClick={() => deleteTask(task._id)}
    aria-label="Delete task"
  >
    <Trash2 size={17} />
  </button>
</div>

                </div>
              ))
            )}
          </div>
        </section>
      </main>

      {/* Add Task Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="task-modal">
            <div className="modal-header">
              <div>
                <h2>
  {editingTaskId !== null ? "Edit Task" : "Create New Task"}
</h2>                           
                <p>Add a new task to your workspace.</p>
              </div>

              <button
                className="close-button"
                onClick={() => setShowModal(false)}
                aria-label="Close modal"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={addTask}>
              <label>Task Title *</label>
              <input
                type="text"
                name="title"
                placeholder="Enter task title"
                value={newTask.title}
                onChange={handleInputChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                placeholder="Describe your task..."
                value={newTask.description}
                onChange={handleInputChange}
                rows="3"
              />

              <div className="form-row">
                <div>
                  <label>Category</label>
                  <select
                    name="category"
                    value={newTask.category}
                    onChange={handleInputChange}
                  >
                    <option>Development</option>
                    <option>College</option>
                    <option>Learning</option>
                    <option>Personal</option>
                    <option>Work</option>
                  </select>
                </div>

                <div>
                  <label>Priority</label>
                  <select
                    name="priority"
                    value={newTask.priority}
                    onChange={handleInputChange}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>

              <label>Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={newTask.dueDate}
                onChange={handleInputChange}
              />

              <div className="modal-buttons">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  <Plus size={17} />
{editingTaskId !== null ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
   
      {showModal && (
        <div className="modal-overlay">
          <div className="task-modal">
            <div className="modal-header">
              <div>
                <h2>
                  {editingTaskId !== null ? "Edit Task" : "Create New Task"}
                </h2>
                <p>Add a new task to your workspace.</p>
              </div>

              <button
                className="close-button"
                onClick={() => setShowModal(false)}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={addTask}>
              <label>Task Title *</label>
              <input
                type="text"
                name="title"
                value={newTask.title}
                onChange={handleInputChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={newTask.description}
                onChange={handleInputChange}
                rows="3"
              />

              <div className="form-row">
                <div>
                  <label>Category</label>
                  <select
                    name="category"
                    value={newTask.category}
                    onChange={handleInputChange}
                  >
                    <option>Development</option>
                    <option>College</option>
                    <option>Learning</option>
                    <option>Personal</option>
                    <option>Work</option>
                  </select>
                </div>

                <div>
                  <label>Priority</label>
                  <select
                    name="priority"
                    value={newTask.priority}
                    onChange={handleInputChange}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>

              <label>Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={newTask.dueDate}
                onChange={handleInputChange}
              />

              <div className="modal-buttons">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  <Plus size={17} />
                  {editingTaskId !== null ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Profile Settings Modal */}
      {showProfile && (
        <div className="modal-overlay">
          <div className="task-modal profile-modal">
            <div className="modal-header">
              <div>
                <h2>Profile Settings</h2>
                <p>Manage your account details and password.</p>
              </div>

              <button
                className="close-button"
                onClick={() => setShowProfile(false)}
              >
                <X size={21} />
              </button>
            </div>

            {profileMessage && (
              <p className="profile-message">{profileMessage}</p>
            )}

            <form onSubmit={updateProfile}>
              <h3>Personal Information</h3>

              <label>Full Name</label>
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    name: e.target.value,
                  })
                }
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                value={profileForm.email}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    email: e.target.value,
                  })
                }
                required
              />

              <button type="submit" className="primary-button">
                Save Profile
              </button>
            </form>

            <div className="profile-password-section">
              <h3>Change Password</h3>

              <form onSubmit={changePassword}>
                <label>Current Password</label>
                <input
                  type="password"
                  value={passwordForm.currentPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      currentPassword: e.target.value,
                    })
                  }
                  required
                />

                <label>New Password</label>
                <input
                  type="password"
                  minLength={8}
                  value={passwordForm.newPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      newPassword: e.target.value,
                    })
                  }
                  required
                />

                <button type="submit" className="primary-button">
                  Update Password
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
