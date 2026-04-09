import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { getTasks, createTask, updateTask, deleteTask } from "./services/api";

interface Task {
  id: number;
  title: string;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Loading state
  const [loading, setLoading] = useState(false);

  // Success message
  const [message, setMessage] = useState("");

  // Error message
  const [error, setError] = useState("");

  // Load tasks from backend
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      // Artificial delay so loading message is visible
      await new Promise((resolve) => setTimeout(resolve, 800));

      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  };
  // Add or update task
  const saveTask = async (title: string) => {
    if (!title) {
      setError("Task title cannot be empty.");
      return;
    }

    try {
      setError("");
      setMessage("");

      if (editingId) {
        await updateTask(editingId, title);
        setEditingId(null);
        setMessage("Task updated successfully.");
      } else {
        await createTask(title);
        setMessage("Task added successfully.");
      }

      await fetchTasks();

      // Clear success message after 2 seconds
      setTimeout(() => {
        setMessage("");
      }, 2000);
    } catch (err) {
      setError("Something went wrong while saving the task.");
    }
  };

  // Delete task
  const removeTask = async (id: number) => {
    try {
      setError("");
      setMessage("");

      await deleteTask(id);
      setMessage("Task deleted successfully.");

      await fetchTasks();

      setTimeout(() => {
        setMessage("");
      }, 2000);
    } catch (err) {
      setError("Something went wrong while deleting the task.");
    }
  };

  // Select task for editing
  const editTask = (task: Task) => {
    setEditingId(task.id);
    setMessage("Editing task...");
    setError("");

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
      <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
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

          <TaskForm onSave={saveTask} editingId={editingId} tasks={tasks} />
          <TaskList tasks={tasks} onDelete={removeTask} onEdit={editTask} />
        </div>
      </div>
  );
}

export default App;