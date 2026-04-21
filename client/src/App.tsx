import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { getTasks, createTask, updateTask, deleteTask } from "./services/api";

// Structure of a task received from backend
interface Task {
  id: number;
  title: string;
  description?: string;
  dueDate?: string;
  status?: string;
}

// Data sent from form to backend
interface TaskFormData {
  title: string;
  description: string;
  dueDate: string;
  status?: string;
}

function App() {
  // Stores all tasks fetched from backend
  const [tasks, setTasks] = useState<Task[]>([]);

  // Stores search input value
  const [searchTerm, setSearchTerm] = useState("");

  // Stores selected filter (all / todo / completed)
  const [statusFilter, setStatusFilter] = useState("all");

  // Tracks which task is being edited
  const [editingId, setEditingId] = useState<number | null>(null);

  // UI states for feedback
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      // Small delay to show loading message
      await new Promise((resolve) => setTimeout(resolve, 500));

      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  // Handles both create and update actions
  const saveTask = async (taskData: TaskFormData) => {
    // Basic validation
    if (!taskData.title.trim()) {
      setError("Task title cannot be empty.");
      return;
    }

    try {
      setError("");
      setMessage("");

      // If editing, update existing task
      if (editingId !== null) {
        await updateTask(editingId, taskData);
        setEditingId(null);
        setMessage("Task updated successfully.");
      } else {
        // Otherwise create new task
        await createTask(taskData);
        setMessage("Task added successfully.");
      }

      // Refresh list after change
      await fetchTasks();

      // Clear success message after delay
      setTimeout(() => setMessage(""), 2000);
    } catch (err: any) {
      // Show real error message from backend (e.g. expired token)
      setError(err.message || "Something went wrong while saving the task.");
    }
  };

  // Delete a task
  const removeTask = async (id: number) => {
    try {
      setError("");
      setMessage("");

      await deleteTask(id);
      setMessage("Task deleted successfully.");

      // Refresh list after deletion
      await fetchTasks();

      setTimeout(() => setMessage(""), 2000);
    } catch (err: any) {
      setError(err.message || "Something went wrong while deleting the task.");
    }
  };

  // Set selected task into edit mode
  const editTask = (task: Task) => {
    setEditingId(task.id);
    setMessage("Editing task...");
    setError("");

    setTimeout(() => setMessage(""), 2000);
  };

  // Load tasks when app starts
  useEffect(() => {
    fetchTasks();
  }, []);

  // Filter tasks based on search text and status
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesStatus =
        statusFilter === "all" || task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
      <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

          {/* App title */}
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Task Manager
          </h1>

          {/* Loading message */}
          {loading && (
              <p className="text-blue-600 text-sm mb-3 text-center">
                Loading tasks...
              </p>
          )}

          {/* Success message */}
          {message && (
              <p className="text-green-600 text-sm mb-3 text-center">
                {message}
              </p>
          )}

          {/* Error message */}
          {error && (
              <p className="text-red-600 text-sm mb-3 text-center">
                {error}
              </p>
          )}

          {/* Search input */}
          <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full mb-3 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Filter buttons */}
          <div className="flex gap-2 mb-4">
            <button
                onClick={() => setStatusFilter("all")}
                className={`px-3 py-1 rounded-lg ${
                    statusFilter === "all" ? "bg-gray-800 text-white" : "bg-gray-200"
                }`}
            >
              All
            </button>

            <button
                onClick={() => setStatusFilter("todo")}
                className={`px-3 py-1 rounded-lg ${
                    statusFilter === "todo"
                        ? "bg-yellow-500 text-white"
                        : "bg-gray-200"
                }`}
            >
              To Do
            </button>

            <button
                onClick={() => setStatusFilter("completed")}
                className={`px-3 py-1 rounded-lg ${
                    statusFilter === "completed"
                        ? "bg-green-600 text-white"
                        : "bg-gray-200"
                }`}
            >
              Completed
            </button>
          </div>

          {/* Form for adding/updating tasks */}
          <TaskForm
              onSave={saveTask}
              editingId={editingId}
              tasks={tasks}
          />

          {/* Display filtered task list */}
          <TaskList
              tasks={filteredTasks}
              onDelete={removeTask}
              onEdit={editTask}
          />
        </div>
      </div>
  );
}

export default App;