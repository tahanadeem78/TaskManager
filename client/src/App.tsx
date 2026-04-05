import { useEffect, useState } from "react";

// Task interface describes the structure of a task object
interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

function App() {
  // State to store all tasks
  const [tasks, setTasks] = useState<Task[]>([]);

  // State for the task title input
  const [title, setTitle] = useState("");

  // State to track if we are editing a task
  const [editingId, setEditingId] = useState<number | null>(null);

  // Fetch all tasks from the backend API
  const fetchTasks = async () => {
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data);
  };

  // Add a new task or update an existing task
  const saveTask = async () => {
    if (!title) return;

    // If editingId exists, update the task
    if (editingId) {
      await fetch(`/api/tasks/${editingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      setEditingId(null);
    } else {
      // Otherwise create a new task
      await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
    }

    // Clear input and refresh task list
    setTitle("");
    fetchTasks();
  };

  // Delete a task
  const deleteTask = async (id: number) => {
    await fetch(`/api/tasks/${id}`, {
      method: "DELETE",
    });
    fetchTasks();
  };

  // When Edit button is clicked, load task title into input
  const editTask = (task: Task) => {
    setTitle(task.title);
    setEditingId(task.id);
  };

  // Load tasks when the page first loads
  useEffect(() => {
    fetchTasks();
  }, []);

  return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">

          {/* Page Title */}
          <h1 className="text-3xl font-bold text-black mb-6 text-center">
            Task Manager
          </h1>

          {/* Input and Add/Update Button */}
          <div className="flex gap-2 mb-4">
            <input
                className="flex-1 border border-gray-300 p-2 rounded text-black"
                placeholder="Enter task"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button
                onClick={saveTask}
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              {editingId ? "Update" : "Add"}
            </button>
          </div>

          {/* Task List */}
          <ul className="space-y-2">
            {tasks.map((task) => (
                <li
                    key={task.id}
                    className="flex justify-between items-center bg-gray-100 p-2 rounded"
                >
                  <span className="text-gray-800">{task.title}</span>

                  {/* Edit and Delete buttons */}
                  <div className="flex gap-2">
                    <button
                        onClick={() => editTask(task)}
                        className="bg-yellow-500 text-white px-2 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                        onClick={() => deleteTask(task.id)}
                        className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </li>
            ))}
          </ul>

        </div>
      </div>
  );
}

export default App;