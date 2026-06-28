import { useState, useEffect, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import Toast from "./components/Toast";
import { getTasks, createTask, updateTask, deleteTask } from "./api/taskApi";
import "./index.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "" });
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    sortBy: "createdAt",
    order: "desc",
  });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 3000);
  };

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.sortBy) params.sortBy = filters.sortBy;
      if (filters.order) params.order = filters.order;

      const res = await getTasks(params);
      setTasks(res.data);
    } catch (error) {
      showToast("Failed to load tasks. Is the server running?", "error");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData);
        showToast("Task updated successfully!");
        setEditingTask(null);
      } else {
        await createTask(formData);
        showToast("Task added successfully!");
      }
      fetchTasks();
    } catch (error) {
      showToast(error.response?.data?.message || "Something went wrong", "error");
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      showToast("Task deleted successfully!");
      fetchTasks();
    } catch (error) {
      showToast("Failed to delete task", "error");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateTask(id, { status: newStatus });
      showToast("Status updated!");
      fetchTasks();
    } catch (error) {
      showToast("Failed to update status", "error");
    }
  };

  const taskCounts = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === "pending").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Tracker</h1>
        <p>Stay organized, get things done</p>
      </header>

      <main className="app-main">
        <TaskForm
          onSubmit={handleCreateOrUpdate}
          editingTask={editingTask}
          onCancel={handleCancelEdit}
        />

        <FilterBar filters={filters} onFilterChange={setFilters} taskCounts={taskCounts} />

        <TaskList
          tasks={tasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
          loading={loading}
        />
      </main>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "" })}
      />
    </div>
  );
}

export default App;
